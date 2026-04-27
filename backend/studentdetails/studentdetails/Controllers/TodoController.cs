using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using studentdetails.Core.DTOs;
using studentdetails.Core.Interface;

namespace studentdetails.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    
    public class TodoController : ControllerBase
    {
        private readonly ITodoService _service;

        public TodoController(ITodoService service)
        {
            _service = service;
        }

        [HttpPost ("tasks_getall")]
        public async Task<IActionResult> GetAll()
        {
            var data = await _service.GetAllAsync();
            return Ok(data);
        }

        [HttpPost("tasks_add")]
        public async Task<IActionResult> Add(TodoCreateDto dto)
        {
            await _service.AddAsync(dto);
            return Ok();
        }

        [HttpPost("tasks_delete")]
        public async Task<IActionResult> Delete([FromBody] DeleteTodoDto dto)
        {
            await _service.DeleteAsync(dto.Id);
            return Ok();
        }
    }
}

//[HttpPost("tasks_delete")]
//public async Task<IActionResult> Delete([FromBody] DeleteDto dto)