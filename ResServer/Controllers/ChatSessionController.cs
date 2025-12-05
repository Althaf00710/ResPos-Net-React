using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class ChatSessionController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public ChatSessionController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<ChatSession>>> GetChatSessions()
		{
			return await _dbconfig.ChatSessions.Include(cs => cs.Messages).ToListAsync();
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<ChatSession>> GetChatSession(int id)
		{
			var chatSession = await _dbconfig.ChatSessions.Include(cs => cs.Messages).FirstOrDefaultAsync(cs => cs.Id == id);

			if (chatSession == null)
			{
				return NotFound();
			}

			return chatSession;
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> PutChatSession(int id, ChatSession chatSession)
		{
			if (id != chatSession.Id)
			{
				return BadRequest();
			}

			_dbconfig.Entry(chatSession).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!ChatSessionExists(id))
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

		[HttpPost]
		public async Task<ActionResult<ChatSession>> PostChatSession(ChatSession chatSession)
		{
			_dbconfig.ChatSessions.Add(chatSession);
			await _dbconfig.SaveChangesAsync();

			return CreatedAtAction("GetChatSession", new { id = chatSession.Id }, chatSession);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteChatSession(int id)
		{
			var chatSession = await _dbconfig.ChatSessions.FindAsync(id);
			if (chatSession == null)
			{
				return NotFound();
			}

			_dbconfig.ChatSessions.Remove(chatSession);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool ChatSessionExists(int id)
		{
			return _dbconfig.ChatSessions.Any(e => e.Id == id);
		}
	}
}
