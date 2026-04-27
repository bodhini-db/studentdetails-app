using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using studentdetails.Core.DTOs;
using studentdetails.Core.Interface;

namespace studentdetails.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _service;

        public AuthController(IAuthService service)
        {
            _service = service;
        }
        [AllowAnonymous]
        [HttpPost("login_details_get")]
        public async Task<IActionResult> Login(LoginRequestDto request)
        {
            try
            {
                var result = await _service.LoginAsync(request);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
        }
    }
}