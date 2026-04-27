using studentdetails.Core.Models;

namespace studentdetails.Core.Interface
{
    public interface ITodoRepository
    {
        Task<List<Todo>> GetAllAsync();
        Task AddAsync(string task);
        Task DeleteAsync(int id);
    }
}
