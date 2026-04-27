
using studentdetails.Core.DTOs;

namespace studentdetails.Core.Interface
{
    public interface ITodoService
    {
        Task<List<TodoResponseDto>> GetAllAsync();
        Task AddAsync(TodoCreateDto dto);
        Task DeleteAsync(int id);
    }
}