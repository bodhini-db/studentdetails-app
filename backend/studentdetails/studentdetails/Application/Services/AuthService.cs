using studentdetails.Core.DTOs;
using studentdetails.Core.Interface;

namespace studentdetails.Application.Services
{

    public class AuthService : IAuthService
    {
        private readonly IAuthRepository _repo;
        private readonly JwtTokenService _jwt;

        public AuthService(IAuthRepository repo, JwtTokenService jwt)
        {
            _repo = repo;
            _jwt = jwt;
        }

        public async Task<LoginResponseDto> LoginAsync(LoginRequestDto request)
        {
            var user = await _repo.GetUserAsync(request.Email, request.Password);

            if (user == null)
                throw new Exception("Invalid email or password");

            var token = _jwt.GenerateToken(user.Email, user.Name);

            return new LoginResponseDto
            {
                Email = user.Email,
                Name = user.Name,
                Token = token 
            };
        }
    }
}