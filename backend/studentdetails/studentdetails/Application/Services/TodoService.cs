using studentdetails.Core.DTOs;
using studentdetails.Core.Interface;

namespace studentdetails.Application.Services
{
    public class TodoService : ITodoService
    {
        private readonly ITodoRepository _repo;

        public TodoService(ITodoRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<TodoResponseDto>> GetAllAsync()
        {
            var todos = await _repo.GetAllAsync();

            return todos.Select(t => new TodoResponseDto
            {
                Id = t.Id,
                Task = t.Task
            }).ToList();
        }

        public async Task AddAsync(TodoCreateDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Task))
                throw new Exception("Task cannot be empty");

            await _repo.AddAsync(dto.Task);
        }

        public async Task DeleteAsync(int id)
        {
            await _repo.DeleteAsync(id);
        }
    }
}