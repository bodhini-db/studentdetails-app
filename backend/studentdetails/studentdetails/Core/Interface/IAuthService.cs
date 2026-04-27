using studentdetails.Core.DTOs;

namespace studentdetails.Core.Interface
{
     public interface IAuthService
    {
        Task<LoginResponseDto> LoginAsync(LoginRequestDto request);
    }
}