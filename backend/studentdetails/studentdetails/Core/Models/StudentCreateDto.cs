namespace studentdetails.Core.Models
{
    public class StudentCreateDto
    {
        public long? RollNumber { get; set; }
        public string Name { get; set; } = "";
        public int Age { get; set; }
        public string Course { get; set; } = "";
        public string Email { get; set; } = "";
    }
}

