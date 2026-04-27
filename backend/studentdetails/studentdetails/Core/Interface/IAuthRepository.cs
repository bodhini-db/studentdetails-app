using studentdetails.Core.Models;

namespace studentdetails.Core.Interface
{
    public interface IAuthRepository
    {
        Task<User> GetUserAsync(string email, string password);
    }
}
