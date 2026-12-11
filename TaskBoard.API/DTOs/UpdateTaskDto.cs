using System.ComponentModel.DataAnnotations;
using TaskBoard.Api.Models;
using TaskBoard.API.Models;

namespace TaskBoard.Api.DTOs;

public class UpdateTaskDto
{
    [Required]
    [StringLength(100, MinimumLength = 1)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string Description { get; set; } = string.Empty;

    public KanbanStatus Status { get; set; }
}
