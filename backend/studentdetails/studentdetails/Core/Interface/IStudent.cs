using studentdetails.Core.Models;

namespace studentdetails.Core.Interface
{
    public interface IStudent
    {
        Task AddAsync(StudentCreateDto student);
        Task<List<Student>> GetAllAsync();
        Task DeleteAsync(long id);
    }

    
}

