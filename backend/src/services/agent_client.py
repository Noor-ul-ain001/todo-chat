"""
Agent Client Module

Provides interface for backend API to invoke the agent system.
Connects to agents and processes user requests.
"""

import logging
import re
from typing import Dict, Any
from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

logger = logging.getLogger(__name__)


class AgentClient:
    """
    Client for invoking the agent system from the API.

    Simplified version for Phase 3 that provides basic task management responses.
    """

    def __init__(self, mcp_server_url: str = None):
        """
        Initialize agent client.

        Args:
            mcp_server_url: URL of MCP server (defaults to env var)
        """
        logger.info("AgentClient initialized (simplified mode)")

    async def process_chat_message(
        self,
        raw_input: str,
        user_id: str,
        db: AsyncSession = None,
        modality: str = "text",
        metadata: Dict[str, Any] = None
    ) -> Dict[str, Any]:
        """
        Process a chat message through the agent system.

        Args:
            raw_input: User's raw input message
            user_id: User ID
            db: Database session for task operations
            modality: Input modality (text | voice | image)
            metadata: Additional metadata (image data, etc.)

        Returns:
            Agent processing result with formatted response
        """
        logger.info(f"AgentClient processing message for user {user_id}: {raw_input[:50]}...")

        try:
            action = self._detect_action(raw_input)

            # Perform actual task operations if database is provided
            if db and action == "create_task":
                task_title = self._extract_task_title(raw_input)
                task = await self._create_task(db, user_id, task_title)

                return {
                    "success": True,
                    "response": f"✓ Task created successfully: '{task_title}'",
                    "intent": {
                        "action": action,
                        "raw_input": raw_input
                    },
                    "operation_result": {
                        "task_id": task.id,
                        "title": task.title
                    },
                    "agents_invoked": ["AgentClient"],
                    "tool_calls": ["create_task"],
                    "tasks_affected": [task.id]
                }

            elif db and action == "list_tasks":
                tasks = await self._list_tasks(db, user_id)
                if tasks:
                    task_list = "\n".join([f"• {t.title} (ID: {t.id})" for t in tasks[:5]])
                    response = f"Here are your tasks:\n{task_list}"
                else:
                    response = "You don't have any tasks yet. Try creating one!"

                return {
                    "success": True,
                    "response": response,
                    "intent": {"action": action, "raw_input": raw_input},
                    "operation_result": {"count": len(tasks)},
                    "agents_invoked": ["AgentClient"],
                    "tool_calls": ["list_tasks"],
                    "tasks_affected": []
                }

            else:
                # Fallback response
                result = {
                    "success": True,
                    "response": self._generate_simple_response(raw_input),
                    "intent": {
                        "action": action,
                        "raw_input": raw_input
                    },
                    "operation_result": {},
                    "agents_invoked": ["AgentClient"],
                    "tool_calls": [],
                    "tasks_affected": []
                }

            logger.info(f"AgentClient completed processing successfully")
            return result

        except Exception as e:
            logger.error(f"AgentClient error: {e}", exc_info=True)
            return {
                "success": False,
                "response": "An unexpected error occurred. Please try again.",
                "error": {
                    "code": "AGENT_CLIENT_ERROR",
                    "message": str(e)
                },
                "agents_invoked": ["AgentClient"]
            }

    def _detect_action(self, raw_input: str) -> str:
        """Simple action detection from input text."""
        text_lower = raw_input.lower()

        if any(word in text_lower for word in ["add", "create", "new"]):
            return "create_task"
        elif any(word in text_lower for word in ["list", "show", "get", "view"]):
            return "list_tasks"
        elif any(word in text_lower for word in ["update", "edit", "modify", "change"]):
            return "update_task"
        elif any(word in text_lower for word in ["complete", "done", "finish"]):
            return "complete_task"
        elif any(word in text_lower for word in ["delete", "remove"]):
            return "delete_task"
        else:
            return "unknown"

    def _generate_simple_response(self, raw_input: str) -> str:
        """Generate a simple response based on the input."""
        action = self._detect_action(raw_input)

        if action == "create_task":
            return "I understand you want to create a task. Try something like 'add task: buy groceries'"
        elif action == "list_tasks":
            return "To view your tasks, try 'show my tasks' or 'list tasks'"
        elif action == "update_task":
            return "To update a task, please use the dashboard UI."
        elif action == "complete_task":
            return "To complete a task, please use the dashboard UI."
        elif action == "delete_task":
            return "To delete a task, please use the dashboard UI."
        else:
            return "I can help you manage tasks! Try: 'add task: your task here' or 'show my tasks'"

    def _extract_task_title(self, raw_input: str) -> str:
        """Extract task title from user input."""
        # Remove common prefixes
        text = raw_input.strip()
        patterns = [
            r'^(?:add|create|new)\s+(?:task|todo)?\s*:?\s*(.+)$',
            r'^(?:add|create|new)\s+(.+)$',
            r'^(.+)$'  # fallback: use entire input
        ]

        for pattern in patterns:
            match = re.match(pattern, text, re.IGNORECASE)
            if match:
                title = match.group(1).strip()
                if title:
                    return title

        return text

    async def _create_task(self, db: AsyncSession, user_id: str, title: str):
        """Create a new task in the database."""
        from ..models.task import Task, TaskStatus, TaskPriority

        task = Task(
            user_id=user_id,
            title=title,
            description="",
            status=TaskStatus.PENDING,
            priority=TaskPriority.MEDIUM,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        )

        db.add(task)
        await db.commit()
        await db.refresh(task)

        logger.info(f"Created task {task.id}: {title}")
        return task

    async def _list_tasks(self, db: AsyncSession, user_id: str):
        """List tasks for a user."""
        from ..models.task import Task

        query = select(Task).where(Task.user_id == user_id).order_by(Task.created_at.desc())
        result = await db.execute(query)
        tasks = result.scalars().all()

        return tasks

    async def close(self):
        """Close the agent client and cleanup resources."""
        logger.info("AgentClient closed")

    async def __aenter__(self):
        """Async context manager entry."""
        return self

    async def __aexit__(self, exc_type, exc_val, exc_tb):
        """Async context manager exit."""
        await self.close()
