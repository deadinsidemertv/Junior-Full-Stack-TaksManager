using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.Api.Data;
using TaskManager.Api.Models;

namespace TaskManager.Api.Controllers
{
    [ApiController]   //Пометка api
    [Route("api/[controller]")]  //эндпоинт
    public class UsersController : ControllerBase
    {
        private readonly TaskManagerContext _context; //Контекст ДБ

        public UsersController(TaskManagerContext context)
        {
            _context = context; //Получаем контекст в коснтрукоре 
        }

        [HttpGet] // api/users
        public async Task<ActionResult<IEnumerable<User>>> GetUsers()  //Метод получения всех пользователей
        {
            return await _context.Users.ToListAsync();
        }

        [HttpGet("{id}")]  // /api/users/(id)
        public async Task<ActionResult<User>> GetUserID(int id)  //Метод получения конкретного пользователя по id
        {
            var user =  await _context.Users.FindAsync(id);

            if (user == null)
                return NotFound();

            return user;
        }

        [HttpPost]
        public async Task<ActionResult<User>> CreateUser(User user)
        {
            _context.Users.Add(user);                                     //Создаём пользователя

            await _context.SaveChangesAsync(); //Сохраняем бд

            return CreatedAtAction(nameof(GetUserID), new { id = user.Id },user); //Возвращаем тип запроса, и по какому пути искать контент
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<User>> UpdateUser(int id,User user)
        {
            if (id != user.Id)
                return BadRequest(); // защита от несовпадения ID

            _context.Entry(user).State = EntityState.Modified;  //Помечаем сущеность изменённой

            try
            {
                await _context.SaveChangesAsync(); //Пробуем сохранить изменения в бд
            }
            catch(DbUpdateConcurrencyException)
            {
                if (!await _context.Users.AnyAsync(e => e.Id == id))  //Проверяем есть ли в бд сущность user с id из параметра если нет выбрасываем 404
                    return NotFound();

                throw;
            }

            return NoContent(); 
        }

        [HttpDelete("{id}")] //Delete запрос по id
        public async Task<IActionResult> DeleteUser(int id) 
        {
            var user = await _context.Users.FindAsync(id);  //ищем юзера по id

            if(user == null)
                return NotFound();  //Если нет 404

            _context.Users.Remove(user); //Удаляем
             
            await _context.SaveChangesAsync(); //Сохраняем бд

            return NoContent();
        }

       

    }
}
