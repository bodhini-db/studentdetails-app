using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using studentdetails.Application.Services;
using studentdetails.Core.DTOs;
using studentdetails.Core.Models;

namespace studentdetails.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    
    public class StudentsController : ControllerBase
    {
        private readonly StudentService _studentService;

        public StudentsController(StudentService studentService)
        {
            _studentService = studentService;
        }

        [HttpPost("student_GetAll")]
        public async Task<IActionResult> GetStudents()
        {
            return Ok(await _studentService.GetStudentsAsync());
        }

        [HttpPost("student_Add")]
        public async Task<IActionResult> AddStudent([FromBody] StudentCreateDto student)
        {
            await _studentService.AddStudentAsync(student);
            return Ok("Student added successfully");
        }

        [HttpPost("student_delete")]
        public async Task<IActionResult> Delete([FromBody] StudentDeleteDto dto)
        {
            await _studentService.DeleteStudentAsync(dto.Id);
            return Ok("Deleted successfully");
        }
    }
}