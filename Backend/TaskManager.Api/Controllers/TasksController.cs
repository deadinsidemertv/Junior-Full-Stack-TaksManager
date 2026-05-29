using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.Api.Data;
using TaskManager.Api.Models;

namespace TaskManager.Api.Controllers
{
    [ApiController]   //Пометка api
    [Route("api/[controller]")]  //эндпоинт
    public class TasksController : ControllerBase
    {
        private readonly TaskManagerContext _context;
        public TasksController(TaskManagerContext context) 
        {
            _context = context;
        }

        [HttpPost]
        public async Task<ActionResult> CreateTask(TaskItem task)
        {
            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetTaskWithUsers), new { id = task.Id }, task);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTask(int id)
        {
            var task = await _context.Tasks.FindAsync(id);

            if (task == null)
                return NotFound();

            _context.Tasks.Remove(task);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<TaskItem>> GetTask(int id)
        {
            var task = await _context.Tasks.FindAsync(id);
            if (task == null)
                return NotFound();
            return Ok(task);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateTask(int id, TaskItem UpdateTask)
        {
            if (id != UpdateTask.Id)
                return BadRequest();

            var task = await _context.Tasks.FindAsync(id);
            if (task == null)
                return NotFound();

            task.Title = UpdateTask.Title;
            task.Description = UpdateTask.Description;
            task.Status = UpdateTask.Status;
            task.UserId = UpdateTask.UserId;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpGet("with-users")]
        public async Task<ActionResult> GetTaskWithUsers()
        {
            var tasks = await _context.Tasks
                .Where(t => t.UserId != null)
                .Include(t => t.User)
                .Select(t => new
                {
                    t.Id,
                    t.Title,
                    t.Description,
                    t.Status,
                    UserName = t.User!.Name,
                    UserEmail = t.User!.Email,
                })
                .ToListAsync();

            return Ok(tasks);
        }

        [HttpGet("without-tasks")]
        public async Task<ActionResult> GetUserWithoutTasks()
        {
            var users = await _context.Users
                .Include(u => u.Tasks)
                .Where(u => !u.Tasks.Any())
                .Select(u => new { u.Id, u.Name, u.Email })
                .ToListAsync();

            return Ok(users);
        }

        
    }
}
