using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.Services;
using UserService.Models;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class RoleController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public RoleController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<Role>>> GetRoles()
		{
			return await _dbconfig.Roles.ToListAsync();
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<Role>> GetRole(int id)
		{
			var role = await _dbconfig.Roles.FindAsync(id);

			if (role == null)
			{
				return NotFound();
			}

			return role;
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> PutRole(int id, Role role)
		{
			if (id != role.Id)
			{
				return BadRequest();
			}

			_dbconfig.Entry(role).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!RoleExists(id))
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

		[HttpPost("createnew")]
		public async Task<ActionResult<Role>> PostRole(Role role)
		{
			_dbconfig.Roles.Add(role);
			await _dbconfig.SaveChangesAsync();

			return CreatedAtAction("GetRole", new { id = role.Id }, role);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteRole(int id)
		{
			var role = await _dbconfig.Roles.FindAsync(id);
			if (role == null)
			{
				return NotFound();
			}

			_dbconfig.Roles.Remove(role);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool RoleExists(int id)
		{
			return _dbconfig.Roles.Any(e => e.Id == id);
		}

	}
}
