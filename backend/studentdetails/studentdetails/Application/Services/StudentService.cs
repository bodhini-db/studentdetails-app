using studentdetails.Core.Interface;
using studentdetails.Core.Models;

namespace studentdetails.Application.Services
{
    public class StudentService
    {
        private readonly IStudent _studentRepository;

        public StudentService(IStudent studentRepository)
        {
            _studentRepository = studentRepository;
        }

        public Task<List<Student>> GetStudentsAsync()
        {
            return _studentRepository.GetAllAsync();
        }

        
        public async Task AddStudentAsync(StudentCreateDto student)
        {
            if (string.IsNullOrWhiteSpace(student.Name))
                throw new Exception("Name is required");

            if (student.Age <= 0)
                throw new Exception("Age must be greater than 0");

            if (string.IsNullOrWhiteSpace(student.Course))
                throw new Exception("Course is required");

            if (string.IsNullOrWhiteSpace(student.Email))
                throw new Exception("Email is required");

            // Handle roll number
            if (student.RollNumber == null || student.RollNumber == 0)
            {
                // Example: auto-generate roll number
                student.RollNumber = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
            }

            await _studentRepository.AddAsync(student);
        }

        public Task DeleteStudentAsync(long id)
        {
            return _studentRepository.DeleteAsync(id);
        }
    }
}

