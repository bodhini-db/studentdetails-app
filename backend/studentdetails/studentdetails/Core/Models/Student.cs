namespace studentdetails.Core.Models;

public class Student
{
    public long Id { get; set; }        // BIGINT
    public long RollNumber { get; set; } // BIGINT
    public string Name { get; set; } = "";
    public int Age { get; set; }
    public string Course { get; set; } = "";
    public string Email { get; set; } = "";
}
