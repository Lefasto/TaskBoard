using System.ComponentModel.DataAnnotations;
using TaskBoard.API.Models;

namespace TaskBoard.Api.DTOs;

public class UpdateTaskStatusDto
{
    [Required]
    public KanbanStatus? Status { get; set; }
}
