using System.ComponentModel.DataAnnotations;
using UserService.Models;

namespace ResServer.Models
{
	public class ChatSession
	{
		[Key]
		public int Id { get; set; }  

		[Required]
		public int CustomerId { get; set; } 

		public Customer Customer { get; set; } 

		[Required]
		public int AdminId { get; set; } 

		public User User { get; set; }  

		public List<ChatMessage> Messages { get; set; }
	}
}
