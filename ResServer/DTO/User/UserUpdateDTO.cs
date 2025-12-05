namespace ResServer.DTO.User
{
	public class UserUpdateDTO
	{
		public int Id { get; set; }
		public string Username { get; set; }
		public int RoleId { get; set; }
		public string Name { get; set; }
		public string Email { get; set; }
		public string Phone { get; set; }
	}
}
