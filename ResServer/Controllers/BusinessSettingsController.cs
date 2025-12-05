using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.DTO.BusinessSettings;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class BusinessSettingsController : ControllerBase
	{
        private readonly Dbconfig _dbconfig;

        public BusinessSettingsController(Dbconfig dbconfig)
        {
            _dbconfig = dbconfig;
        }

        [HttpGet("general")]
        public async Task<ActionResult<IEnumerable<BusinessSettingsGeneralDTO>>> GetBusinessSettingsGeneral()
        {
            // Retrieve data from the database
            var businessSettingsList = await _dbconfig.BusinessSettings.ToListAsync();

            // Map to the DTO
            var businessSettingsDtoList = businessSettingsList.Select(bs => new BusinessSettingsGeneralDTO
            {
                Monday = bs.Monday,
                Tuesday = bs.Tuesday,
                Wednesday = bs.Wednesday,
                Thursday = bs.Thursday,
                Friday = bs.Friday,
                Saturday = bs.Saturday,
                Sunday = bs.Sunday,
                Address = bs.Address,
                Phone = bs.Phone,
                Email = bs.Email
            }).ToList();

            return Ok(businessSettingsDtoList);
        }

        [HttpPut("general/edit")]
        public async Task<IActionResult> EditBusinessSettingsDetail([FromBody] BusinessSettingsDetailEditDTO dto)
        {
            // Check
            var businessSettings = await _dbconfig.BusinessSettings.FindAsync(1);
            if (businessSettings == null)
            {
                return NotFound();
            }

            // Update
            businessSettings.Address = dto.Address;
            businessSettings.Phone = dto.Phone;
            businessSettings.Email = dto.Email;

            try
            {
                await _dbconfig.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
               return NotFound();
            }

            return NoContent(); 
        }

        [HttpPut("days/edit")]
        public async Task<IActionResult> EditBusinessDays([FromBody] BusinessSettingsDaysDTO model)
        {
            var settings = await _dbconfig.BusinessSettings.FindAsync(1);

            if (settings == null)
            {
                return NotFound("Business settings not found.");
            }

            settings.Monday = model.Monday;
            settings.Tuesday = model.Tuesday;
            settings.Wednesday = model.Wednesday;
            settings.Thursday = model.Thursday;
            settings.Friday = model.Friday;
            settings.Saturday = model.Saturday;
            settings.Sunday = model.Sunday;

            // Save changes
            await _dbconfig.SaveChangesAsync();

            return Ok(settings);  // Return the updated object
        }

        [HttpGet("days/view")]
        public async Task<ActionResult<BusinessSettingsDaysDTO>> GetBusinessDays()
        {
            var settings = await _dbconfig.BusinessSettings.FindAsync(1);

            if (settings == null)
            {
                return NotFound("Business settings not found.");
            }

            // Map to DTO
            var daysDTO = new BusinessSettingsDaysDTO
            {
                Monday = settings.Monday,
                Tuesday = settings.Tuesday,
                Wednesday = settings.Wednesday,
                Thursday = settings.Thursday,
                Friday = settings.Friday,
                Saturday = settings.Saturday,
                Sunday = settings.Sunday
            };

            return Ok(daysDTO);
        }

        [HttpGet("general/view")]
        public async Task<ActionResult<BusinessSettingsDaysDTO>> GetBusinessGeneral()
        {
            var settings = await _dbconfig.BusinessSettings.FindAsync(1);

            if (settings == null)
            {
                return NotFound("Business settings not found.");
            }

            // Map to DTO
            var GeneralDTO = new BusinessSettingsDetailEditDTO
            {
                Address = settings.Address,
                Phone = settings.Phone,
                Email = settings.Email
            };

            return Ok(GeneralDTO);
        }

        [HttpPut("edit-company-img")]
        public async Task<IActionResult> EditCompanyImage(IFormFile? file)
        {
            // Fetch the business settings record (ID is always 1)
            var settings = await _dbconfig.BusinessSettings.FindAsync(1);
            if (settings == null)
            {
                return NotFound("Business settings not found.");
            }

            // If a new file is provided, handle the file upload
            if (file != null && file.Length > 0)
            {
                // Define the folder where the image will be saved
                var folderPath = Path.Combine("wwwroot", "images");

                // Ensure the folder exists
                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }

                // Generate a unique file name using GUID to avoid collisions
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
                var filePath = Path.Combine(folderPath, fileName);

                // Save the file to the server
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Generate the file's URL
                var fileUrl = $"images/{fileName}";

                // Update the CompanyImgUrl with the new URL
                settings.CompanyImgUrl = fileUrl;
            }

            // Update other fields if necessary (you can add more DTOs if needed)
            await _dbconfig.SaveChangesAsync();

            // Return the updated settings
            return Ok(settings);
        }

        [HttpPut("edit-display-img")]
        public async Task<IActionResult> EditDisplayImage(IFormFile? file)
        {
            // Fetch the business settings record (ID is always 1)
            var settings = await _dbconfig.BusinessSettings.FindAsync(1);
            if (settings == null)
            {
                return NotFound("Business settings not found.");
            }

            // If a new file is provided, handle the file upload
            if (file != null && file.Length > 0)
            {
                // Define the folder where the image will be saved
                var folderPath = Path.Combine("wwwroot", "images");

                // Ensure the folder exists
                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }

                // Generate a unique file name using GUID to avoid collisions
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
                var filePath = Path.Combine(folderPath, fileName);

                // Save the file to the server
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Generate the file's URL
                var fileUrl = $"images/{fileName}";

                // Update the DisplayImgUrl with the new URL
                settings.DisplayImgUrl = fileUrl;
            }

            // Update other fields if necessary (you can add more DTOs if needed)
            await _dbconfig.SaveChangesAsync();

            return Ok(settings);
        }

        [HttpPatch("edit-business-hours")]
        public async Task<IActionResult> EditBusinessHours([FromBody] BusinessSettingsHoursPatchDTO patchDto)
        {
            // Fetch the business settings record (ID is always 1)
            var settings = await _dbconfig.BusinessSettings.FindAsync(1);
            if (settings == null)
            {
                return NotFound("Business settings not found.");
            }

            // Update each day if provided in the patch request
            if (patchDto.Monday != null) settings.Monday = patchDto.Monday;
            if (patchDto.Tuesday != null) settings.Tuesday = patchDto.Tuesday;
            if (patchDto.Wednesday != null) settings.Wednesday = patchDto.Wednesday;
            if (patchDto.Thursday != null) settings.Thursday = patchDto.Thursday;
            if (patchDto.Friday != null) settings.Friday = patchDto.Friday;
            if (patchDto.Saturday != null) settings.Saturday = patchDto.Saturday;
            if (patchDto.Sunday != null) settings.Sunday = patchDto.Sunday;

            // Save changes to the database
            await _dbconfig.SaveChangesAsync();

            // Return the updated settings
            return Ok(settings);
        }

        [HttpGet("company-img")]
        public async Task<IActionResult> GetCompanyImage()
        {
            // Fetch the business settings record (ID is always 1)
            var settings = await _dbconfig.BusinessSettings.FindAsync(1);
            if (settings == null)
            {
                return NotFound("Business settings not found.");
            }

            // Check if the Company Image URL is set
            var companyImgPath = settings.CompanyImgUrl;
            if (string.IsNullOrEmpty(companyImgPath))
            {
                return NotFound("Company image not set.");
            }

            // Determine the physical path of the image
            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", companyImgPath.Replace("/", Path.DirectorySeparatorChar.ToString()));

            if (!System.IO.File.Exists(filePath))
            {
                return NotFound("Company image file not found.");
            }

            // Read the image file and return it
            var image = await System.IO.File.ReadAllBytesAsync(filePath);
            var contentType = GetContentType(filePath);  // Helper method to determine content type
            return File(image, contentType);
        }

        [HttpGet("display-img")]
        public async Task<IActionResult> GetDisplayImage()
        {
            // Fetch the business settings record (ID is always 1)
            var settings = await _dbconfig.BusinessSettings.FindAsync(1);
            if (settings == null)
            {
                return NotFound("Business settings not found.");
            }

            // Check if the Display Image URL is set
            var displayImgPath = settings.DisplayImgUrl;
            if (string.IsNullOrEmpty(displayImgPath))
            {
                return NotFound("Display image not set.");
            }

            // Determine the physical path of the image
            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", displayImgPath.Replace("/", Path.DirectorySeparatorChar.ToString()));

            if (!System.IO.File.Exists(filePath))
            {
                return NotFound("Display image file not found.");
            }

            // Read the image file and return it
            var image = await System.IO.File.ReadAllBytesAsync(filePath);
            var contentType = GetContentType(filePath);  // Helper method to determine content type
            return File(image, contentType);
        }

        private string GetContentType(string path)
        {
            var types = new Dictionary<string, string>
    {
        { ".jpg", "image/jpeg" },
        { ".jpeg", "image/jpeg" },
        { ".png", "image/png" },
        { ".gif", "image/gif" }
    };

            var ext = Path.GetExtension(path).ToLowerInvariant();
            return types.ContainsKey(ext) ? types[ext] : "application/octet-stream";
        }

        [HttpGet("Charges")]
        public async Task<ActionResult<ChargeViewDTO>> GetCharges()
        {
            var settings = await _dbconfig.BusinessSettings.FirstOrDefaultAsync();
            if (settings == null)
            {
                return NotFound();
            }

            var charges = new ChargeViewDTO
            {
                ServiceCharge = settings.ServiceCharge,
                DeliveryCharge = settings.DeliveryCharge
            };

            return Ok(charges);
        }

        // PATCH: api/BusinessSettings/ServiceCharge
        [HttpPatch("ServiceCharge")]
        public async Task<IActionResult> UpdateServiceCharge([FromBody] decimal serviceCharge)
        {
            var settings = await _dbconfig.BusinessSettings.FirstOrDefaultAsync();
            if (settings == null)
            {
                return NotFound();
            }

            settings.ServiceCharge = serviceCharge;
            await _dbconfig.SaveChangesAsync();

            return NoContent(); // or return Ok(settings) if you want to return the updated object
        }

        // PATCH: api/BusinessSettings/DeliveryCharge
        [HttpPatch("DeliveryCharge")]
        public async Task<IActionResult> UpdateDeliveryCharge([FromBody] decimal deliveryCharge)
        {
            var settings = await _dbconfig.BusinessSettings.FirstOrDefaultAsync();
            if (settings == null)
            {
                return NotFound();
            }

            settings.DeliveryCharge = deliveryCharge;
            await _dbconfig.SaveChangesAsync();

            return NoContent(); // or return Ok(settings) if you want to return the updated object
        }



    }
}
