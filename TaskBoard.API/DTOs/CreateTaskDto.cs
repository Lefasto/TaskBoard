using System.ComponentModel.DataAnnotations;

namespace TaskBoard.Api.DTOs;

public class CreateTaskDto
{
    [Required]
    [StringLength(100, MinimumLength = 1)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string Description { get; set; } = string.Empty;
}
