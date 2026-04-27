using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using studentdetails.Core.DTOs;
using studentdetails.Application.Services;

[Authorize]
[ApiController]
[Route("api/file")]
public class FileController : ControllerBase
{
    private readonly FileService _service;

    public FileController(FileService service)
    {
        _service = service;
    }

    [HttpPost("upload")]
    public async Task<IActionResult> Upload(FileUploadDto dto)
    {
        await _service.UploadAsync(dto);
        return Ok();
    }

    [HttpPost("getall")]
    public async Task<IActionResult> GetAll()
    {
        var files = await _service.GetAllAsync();
        return Ok(files);
    }
}