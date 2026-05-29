using System;
using System.Collections.Generic;

namespace TaskManager.Api.Models;

public partial class TaskItem
{
    public int Id { get; set; }

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public string Status { get; set; } = null!;

    public int? UserId { get; set; }

    public virtual User? User { get; set; }
}
