using System.ComponentModel.DataAnnotations;
using TaskBoard.API.Models;

namespace TaskBoard.Api.Models;

public class TaskItem
{
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string Description { get; set; } = string.Empty;

    public KanbanStatus Status { get; set; } = KanbanStatus.Todo;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}