using System.ComponentModel.DataAnnotations;
using UserService.Models;

namespace ResServer.Models
{
	public class ChatMessage
	{
		[Key]
		public int MessageId { get; set; }  

		[Required]
		public int ChatSessionId { get; set; }  

		public ChatSession ChatSession { get; set; } 

		public int? CustomerId { get; set; } 

		public Customer Customer { get; set; } 

		public int? UserId { get; set; }  

		public User User { get; set; } 

		[Required]
		public DateTime SentAt { get; set; } 

		[Required]
		[StringLength(300)]
		public string MessageText { get; set; }  

		public bool IsRead { get; set; }
	}
}
