using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.DTO.User;
using ResServer.Services;
using UserService.Models;
using BCrypt.Net;

namespace ResServer.Controllers
{
	[Route("api/users")]  // Changed the base route to 'users'
	[ApiController]
	public class UserController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public UserController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		// GET: api/users/all
		[HttpGet("all")]
		public async Task<ActionResult<IEnumerable<UserViewDTO>>> GetAllUsers()
		{
			var users = await _dbconfig.Users
				.Include(u => u.Role)
				.Where(u => !u.IsDeleted)
				.Select(u => new UserViewDTO
				{
					Id = u.Id,
					Username = u.Username,
					Name = u.Name,
					Email = u.Email,
					Phone = u.Phone,
					JoinedOn = u.JoinedOn,
					LastLogin = u.LastLogin,
					ActiveNow = u.ActiveNow,
					RoleId = u.Role.Id,
					RoleName = u.Role.Name 
				})
				.ToListAsync();

			return Ok(users);
		}

		// GET: api/users/details/{id}
		[HttpGet("details/{id}")]
		public async Task<ActionResult<UserUpdateDTO>> GetUserDetails(int id)
		{
			var user = await _dbconfig.Users.FindAsync(id);

			if (user == null)
			{
				return NotFound();
			}

			var userDto = new UserUpdateDTO
			{
				Id = user.Id,
				Username = user.Username,
				RoleId = user.RoleId,
				Name = user.Name,
				Email = user.Email,
				Phone = user.Phone
			};

			return Ok(userDto);
		}

		// PUT: api/users/update/{id}
		[HttpPut("update/{id}")]
		public async Task<IActionResult> UpdateUser(int id, UserUpdateDTO userDto)
		{
			// Fetch the existing user from the database
			var existingUser = await _dbconfig.Users.FindAsync(id);

			if (existingUser == null)
			{
				return NotFound();
			}

			// Map the properties from the DTO to the existing user entity
			existingUser.Username = userDto.Username;
			existingUser.RoleId = userDto.RoleId;
			existingUser.Name = userDto.Name;
			existingUser.Email = userDto.Email;
			existingUser.Phone = userDto.Phone;

			// Mark the user entity as modified
			_dbconfig.Entry(existingUser).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!UserExists(id))
				{
					return NotFound();
				}
				else
				{
					throw;
				}
			}

			return NoContent();
		}

		// POST: api/users
		[HttpPost]
		public async Task<ActionResult<User>> CreateUser([FromBody] UserCreateDTO userDto)
		{
			if (userDto == null || string.IsNullOrWhiteSpace(userDto.Username) || string.IsNullOrWhiteSpace(userDto.PasswordHash))
			{
				return BadRequest("Invalid user data");
			}

			// Check if user already exist
			var existingUser = await _dbconfig.Users
				.FirstOrDefaultAsync(u => u.Username == userDto.Username || u.Email == userDto.Email);

			if (existingUser != null)
			{
				return Conflict("A user with the same username or email already exists.");
			}

			var hashedPassword = BCrypt.Net.BCrypt.HashPassword(userDto.PasswordHash);

			var user = new User
			{
				Username = userDto.Username,
				PasswordHash = hashedPassword,
				RoleId = userDto.RoleId,
				Name = userDto.Name,
				Email = userDto.Email,
				Phone = userDto.Phone,
				JoinedOn = DateTime.Now,
				LastLogin = null,
				ActiveNow = false,
				IsDeleted = false
			};

			_dbconfig.Users.Add(user);
			await _dbconfig.SaveChangesAsync();

			return Ok(new { UserId = user.Id, Username = user.Username, UserRole = user.RoleId });
		}
		// DELETE: api/users/remove/{id}
		[HttpDelete("remove/{id}")]
		public async Task<IActionResult> RemoveUser(int id)
		{
			var user = await _dbconfig.Users.FindAsync(id);
			if (user == null)
			{
				return NotFound();
			}

			// Set the IsDeleted field to true
			user.IsDeleted = true;

			// Mark the user entity as modified
			_dbconfig.Entry(user).State = EntityState.Modified;

			// Save changes to the database
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}


		// POST: api/users/login
		[HttpPost("login")]
		public async Task<IActionResult> LoginUser([FromBody] UserLoginDTO loginDto)
		{
			if (loginDto == null || string.IsNullOrWhiteSpace(loginDto.Username) || string.IsNullOrWhiteSpace(loginDto.Password))
			{
				return BadRequest("Invalid login request");
			}

			var user = await _dbconfig.Users
				.Include(u => u.Role)
				.FirstOrDefaultAsync(u => u.Username == loginDto.Username);

			if (user == null || user.IsDeleted || !BCrypt.Net.BCrypt.Verify(loginDto.Password, user.PasswordHash))
			{
				return Unauthorized("Invalid username or password");
			}

			// Update LastLogin and ActiveNow
			user.LastLogin = DateTime.Now;
			user.ActiveNow = true;

			_dbconfig.Users.Update(user);
			await _dbconfig.SaveChangesAsync();

			return Ok(new { UserId = user.Id, Username = user.Username, UserRole = user.Role.Name });
		}

		// POST: api/users/logout
		[HttpPost("logout")]
		public async Task<IActionResult> LogoutUser([FromBody] int userId)
		{
			if (userId <= 0)
			{
				return BadRequest("Invalid user ID");
			}

			var user = await _dbconfig.Users
				.FirstOrDefaultAsync(u => u.Id == userId);

			if (user == null || user.IsDeleted)
			{
				return NotFound("User not found");
			}

			// Update ActiveNow to false
			user.ActiveNow = false;

			_dbconfig.Users.Update(user);
			await _dbconfig.SaveChangesAsync();

			return Ok("User logged out successfully");
		}

		private bool UserExists(int id)
		{
			return _dbconfig.Users.Any(e => e.Id == id);
		}
	}
}
