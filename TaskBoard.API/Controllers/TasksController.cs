using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskBoard.Api.DTOs;
using TaskBoard.Api.Data;
using TaskBoard.Api.Models;
using TaskBoard.API.Models;

namespace TaskBoard.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly TaskBoardDbContext _context;

    public TasksController(TaskBoardDbContext context)
    {
        _context = context;
    }

    // GET: api/tasks
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TaskItem>>> GetTasks()
    {
        return await _context.Tasks
            .AsNoTracking()
            .OrderBy(t => t.Id)
            .ToListAsync();
    }

    // GET: api/tasks/1
    [HttpGet("{id:int}")]
    public async Task<ActionResult<TaskItem>> GetTask(int id)
    {
        var task = await _context.Tasks
            .AsNoTracking()
            .FirstOrDefaultAsync(t => t.Id == id);

        if (task == null)
        {
            return NotFound();
        }

        return Ok(task);
    }

    // POST: api/tasks
    [HttpPost]
    public async Task<ActionResult<TaskItem>> CreateTask(
        CreateTaskDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Title))
        {
            ModelState.AddModelError(
                nameof(dto.Title),
                "Der Titel darf nicht leer sein.");

            return ValidationProblem(ModelState);
        }

        var task = new TaskItem
        {
            Title = dto.Title.Trim(),
            Description = dto.Description ?? string.Empty,
            Status = KanbanStatus.Todo,
            CreatedAt = DateTime.UtcNow
        };

        _context.Tasks.Add(task);

        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetTask),
            new { id = task.Id },
            task);
    }

    // PUT: api/tasks/1
    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateTask(
        int id,
        UpdateTaskDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Title))
        {
            ModelState.AddModelError(
                nameof(dto.Title),
                "Der Titel darf nicht leer sein.");

            return ValidationProblem(ModelState);
        }

        if (!Enum.IsDefined(dto.Status))
        {
            return BadRequest("Ungültiger Status.");
        }

        var task = await _context.Tasks.FindAsync(id);

        if (task == null)
        {
            return NotFound();
        }

        task.Title = dto.Title.Trim();
        task.Description = dto.Description ?? string.Empty;
        task.Status = dto.Status;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    // PATCH: api/tasks/1/status
    [HttpPatch("{id:int}/status")]
    public async Task<IActionResult> UpdateTaskStatus(
        int id,
        UpdateTaskStatusDto dto)
    {
        if (!dto.Status.HasValue ||
            !Enum.IsDefined(dto.Status.Value))
        {
            return BadRequest("Ungültiger Status.");
        }

        var task = await _context.Tasks.FindAsync(id);

        if (task == null)
        {
            return NotFound();
        }

        task.Status = dto.Status.Value;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/tasks/1
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        var task = await _context.Tasks.FindAsync(id);

        if (task == null)
        {
            return NotFound();
        }

        _context.Tasks.Remove(task);

        await _context.SaveChangesAsync();

        return NoContent();
    }
}