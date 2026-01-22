using AuthApplication.Models;
using BrochureManagementApplication.Models;
using DMSAPI.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net;
using System.Net.Mail;
using System.Text;
using WarehouseManagementSystem.DbContexts;
using WM.Services;

namespace BrochureManagementApplication.Controllers
{
    [ApiController]
    [Route("api/Controller")]
    public class BrochureController : Controller
    {
        private readonly AppDbContext _dbContext;
        private readonly DocumentService _documentservices;
        private readonly IConfiguration _configuration;

        public BrochureController(AppDbContext dbContext, DocumentService documentservice, IConfiguration configuration)
        {
            _dbContext = dbContext;
            _documentservices = documentservice;
            _configuration = configuration;
        }

        #region Brochure Releated API's

        [HttpPost("CreateBrochure")]
        public async Task<IActionResult> CreateBrochure(BrochureDto dto)
        {
            try
            {
                string filePath = null;
                string dbFilePath = null;

                if (dto.Image != null)
                {
                    // Determine the folder paths
                    string folderPath = Directory.GetCurrentDirectory();
                    string folderName = "BrochureImages";
                    string portalAddressLink = _configuration["ApiURL"]; 

                    // Combine physical directory path
                    string fullFolderPath = Path.Combine(folderPath, folderName);

                    // Generate a unique file name
                    var fileName = $"{Guid.NewGuid()}_{dto.Image.FileName.Replace(" ", "_")}";

                    // Full file system path (to save file)
                    filePath = Path.Combine(fullFolderPath, fileName);

                    // Database path for API reference
                    dbFilePath = Path.Combine(portalAddressLink, folderName, fileName).Replace("\\", "/");

                    // Ensure directory exists
                    if (!Directory.Exists(fullFolderPath))
                    {
                        Directory.CreateDirectory(fullFolderPath);
                    }

                    // Save the file
                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await dto.Image.CopyToAsync(stream);
                    }
                }

                // Create the Brochure entity
                var brochure = new Brochure
                {
                    BrochureTitle = dto.BrochureTitle,
                    KeyFeatures = dto.KeyFeatures,
                    Benefits = dto.Benefits,
                    ShortDescription = dto.ShortDescription,
                    Technologies = dto.Technologies,
                    AboutTheProduct = dto.AboutTheProduct,
                    Category = dto.Category,
                    Link = dto.Link,
                    Badge = dto.Badge,
                    IsActive = dto.IsActive,
                    CreatedBy = dto.CreatedBy,
                    CreatedOn = DateTime.UtcNow,
                    ModifiedBy = dto.ModifiedBy,
                    ModifiedOn = dto.ModifiedOn,
                    ImagePath = filePath,
                    ImgageDbPath = dbFilePath
                };

                _dbContext.Brochure.Add(brochure);
                await _dbContext.SaveChangesAsync();

                if (dto.Attachments != null && dto.Attachments.Any())
                {
                    var documentDto = new Documentdto
                    {
                        Id = dto.Id.ToString(),
                        Documents = dto.Attachments,
                        DocumentId = brochure.Id.ToString(),
                        //DocumentNameId = dto.DocumentNameId,
                        documentType = "BrochureAttachments",
                        FolderName = "BrochureAttachments",
                        UserID = dto.CreatedBy
                    };
                    await _documentservices.DocumentsUpload(documentDto);
                }

                await _dbContext.SaveChangesAsync();

                // Log message
                Log.DataLog(brochure.Id.ToString(), $"Brochure '{brochure.BrochureTitle}' Created Successfully  By '{brochure.CreatedBy}'", "Brochure Log");

                return Ok(new { success = true, message = "Brochure Created Successfully", data = brochure });
            }
            catch (Exception ex)
            {
                Log.Error("CreateBrochure", $"Exception while creating brochure: {ex.Message}", "Brochure Log");
                return Ok(new { success = false, message = ex.Message });
            }
        }

        [HttpPut("UpdateBrochureById")]
        public async Task<IActionResult> UpdateBrochureById( BrochureDto dto)
        {
            try
            {
                var existingBrochure = await _dbContext.Brochure.FirstOrDefaultAsync(b => b.Id == dto.Id);

                if (existingBrochure == null)
                {
                    return NotFound(new { success = false, message = "Brochure not found." });
                }

                if (!string.IsNullOrEmpty(dto.BrochureTitle))
                    existingBrochure.BrochureTitle = dto.BrochureTitle;

                if (!string.IsNullOrEmpty(dto.KeyFeatures))
                    existingBrochure.KeyFeatures = dto.KeyFeatures;
                if (!string.IsNullOrEmpty(dto.Benefits))
                    existingBrochure.Benefits = dto.Benefits;

                if (!string.IsNullOrEmpty(dto.ShortDescription))
                    existingBrochure.ShortDescription = dto.ShortDescription;

                if (!string.IsNullOrEmpty(dto.Technologies))
                    existingBrochure.Technologies = dto.Technologies;

                if (!string.IsNullOrEmpty(dto.AboutTheProduct))
                    existingBrochure.AboutTheProduct = dto.AboutTheProduct;

                if (!string.IsNullOrEmpty(dto.Category))
                    existingBrochure.Category = dto.Category;

                if (!string.IsNullOrEmpty(dto.Link))
                    existingBrochure.Link = dto.Link;

                if (!string.IsNullOrEmpty(dto.Badge))
                    existingBrochure.Badge = dto.Badge;

                if (dto.IsActive.HasValue)
                    existingBrochure.IsActive = dto.IsActive;

                if (dto.Image != null)
                {
                    if (!string.IsNullOrEmpty(existingBrochure.ImagePath) && System.IO.File.Exists(existingBrochure.ImagePath))
                    {
                        try
                        {
                            System.IO.File.Delete(existingBrochure.ImagePath);
                            Log.DataLog(dto.Id.ToString(), $"Old image deleted: {existingBrochure.ImagePath}", "Brochure Log");
                        }
                        catch (Exception ex)
                        {
                            Log.Error("UpdateBrochureById", $"Failed to delete old image: {ex.Message}", "Brochure Log");
                        }
                    }

                    // Save new image
                    string folderPath = Directory.GetCurrentDirectory();
                    string folderName = "BrochureImages";
                    string portalAddressLink = _configuration["ApiURL"];
                    string fullFolderPath = Path.Combine(folderPath, folderName);

                    // Generate unique file name
                    var fileName = $"{Guid.NewGuid()}_{dto.Image.FileName.Replace(" ", "_")}";
                    string filePath = Path.Combine(fullFolderPath, fileName);
                    string dbFilePath = Path.Combine(portalAddressLink, folderName, fileName).Replace("\\", "/");

                    // Ensure directory exists
                    if (!Directory.Exists(fullFolderPath))
                    {
                        Directory.CreateDirectory(fullFolderPath);
                    }

                    // Save the new file
                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await dto.Image.CopyToAsync(stream);
                    }

                    // Update image paths in entity
                    existingBrochure.ImagePath = filePath;
                    existingBrochure.ImgageDbPath = dbFilePath;
                }

                // Update ModifiedBy and ModifiedOn
                existingBrochure.ModifiedBy = dto.ModifiedBy ?? dto.CreatedBy;
                existingBrochure.ModifiedOn = DateTime.UtcNow;

                // Handle new attachments if provided
                if (dto.Attachments != null && dto.Attachments.Any())
                {
                    // Optional: Remove old attachments if you want to replace them completely
                    var oldAttachments = _dbContext.DocumentMaster
                        .Where(a => a.DocumentId == dto.Id.ToString() && a.DocumentType == "BrochureAttachments");
                    _dbContext.DocumentMaster.RemoveRange(oldAttachments);

                    // Upload new attachments
                    var documentDto = new Documentdto
                    {
                        Id = dto.Id.ToString(),
                        Documents = dto.Attachments,
                        DocumentId = dto.Id.ToString(),
                        documentType = "BrochureAttachments",
                        FolderName = "BrochureAttachments",
                        UserID = dto.ModifiedBy ?? dto.CreatedBy
                    };
                    await _documentservices.DocumentsUpload(documentDto);
                }

                // Save changes to database
                await _dbContext.SaveChangesAsync();

                // Log success
                Log.DataLog(dto.Id.ToString(), $"Brochure '{existingBrochure.BrochureTitle}' Updated Successfully", "Brochure Log");

                return Ok(new
                {
                    success = true,
                    message = "Brochure updated successfully.",
                    data = existingBrochure
                });
            }
            catch (Exception ex)
            {
                Log.Error("UpdateBrochureById", $"Exception while updating brochure ID {dto.Id}: {ex.Message}", "Brochure Log");
                return StatusCode(500, new
                {
                    success = false,
                    message = "An internal server error occurred.",
                    error = ex.Message
                });
            }
        }



        //[HttpGet("GetAllBrochure")]
        //public async Task<IActionResult> GetAllBrochure()
        //{
        //    try
        //    {
        //        var brochure = await _dbContext.Brochure.ToListAsync();
        //        //var document = await _dbContext.DocumentMaster.ToListAsync();

        //        var result = (from b in brochure
        //                      select new
        //                      {

        //                          b.Id,
        //                          b.BrochureTitle,
        //                          b.KeyFeatures,
        //                          b.Benefits,
        //                          b.ShortDescription,
        //                          b.Technologies,
        //                          b.AboutTheProduct,
        //                          b.Category,
        //                          b.Link,
        //                          b.Badge,
        //                          b.IsActive,
        //                          b.ImgageDbPath,
        //                          b.CreatedBy,
        //                          b.CreatedOn,
        //                          b.ModifiedBy,
        //                          b.ModifiedOn,
        //                          //Documents = (from dom in document
        //                          //             where dom.DocumentId == b.Id.ToString()
        //                          //             select  new
        //                          //             {
        //                          //                 dom.Id,
        //                          //                 dom.DocumentType,
        //                          //                 dom.DocumentExtention,
        //                          //                 dom.DocumentName,
        //                          //                 dom.DocumentPath,
        //                          //                 dom.DocumentURL,
        //                          //                 dom.CreatedBy,
        //                          //                 dom.CreatedOn,
        //                          //                 dom.ModifiedBy,
        //                          //                 dom.ModifiedOn

        //                          //             }).ToList(),

        //                      }).OrderByDescending(x => x.CreatedOn).ToList();



        //        return Ok(new { success = true, message = "Brochure Data Extracted Successfully", data = result});
        //    }

        //    catch (Exception ex)
        //    {
        //        return Ok(new { Success = false, Message = ex.Message });
        //    }

        //}

        //[HttpGet("GetBrochureById")]
        //public async Task<IActionResult> GetAllBrochure(int Id)
        //{
        //    try
        //    {
        //        // Fetch brochures and documents
        //        var brochure = await _dbContext.Brochure.ToListAsync();
        //        var document = await _dbContext.DocumentMaster.ToListAsync();
        //        var shareDetails = await _dbContext.ShareBrochure.ToListAsync();

        //        var result = (from b in brochure
        //                      where b.Id == Id
        //                      select new
        //                      {
        //                          b.Id,
        //                          b.BrochureTitle,
        //                          b.KeyFeatures,
        //                          b.Benefits,
        //                          b.ShortDescription,
        //                          b.Technologies,
        //                          b.AboutTheProduct,
        //                          b.Category,
        //                          b.Link,
        //                          b.Badge,
        //                          b.IsActive,
        //                          b.ImgageDbPath,
        //                          b.CreatedBy,
        //                          b.CreatedOn,
        //                          b.ModifiedBy,
        //                          b.ModifiedOn,

        //                          // Documents related to this brochure
        //                          Documents = (from dom in document
        //                                       where dom.DocumentId == b.Id.ToString()
        //                                       select new
        //                                       {
        //                                           dom.Id,
        //                                           dom.DocumentType,
        //                                           dom.DocumentExtention,
        //                                           dom.DocumentName,
        //                                           dom.DocumentPath,
        //                                           dom.DocumentURL,
        //                                           dom.CreatedBy,
        //                                           dom.CreatedOn,
        //                                           dom.ModifiedBy,
        //                                           dom.ModifiedOn
        //                                       }).ToList(),

        //                          // Recent share details for this brochure (last 5 shares, newest first)
        //                          RecentShares = (from s in shareDetails
        //                                          where s.BrochureId == b.Id
        //                                          orderby s.CreatedOn descending
        //                                          select new
        //                                          {
        //                                              s.Id,
        //                                              s.From,
        //                                              s.To,
        //                                              s.Subject,
        //                                              s.Message,
        //                                              s.SharedBy,
        //                                              s.Status,
        //                                              s.CreatedOn,
        //                                              s.ModifiedOn
        //                                          }).Take(5).ToList()
        //                      }).FirstOrDefault(); // only one brochure by Id

        //        if (result == null)
        //            return NotFound(new { success = false, message = "Brochure not found." });

        //        return Ok(new { success = true, message = "Brochure data extracted successfully.", data = result });
        //    }
        //    catch (Exception ex)
        //    {
        //        return StatusCode(500, new { success = false, message = ex.Message });
        //    }
        //}


        //[HttpGet("GetAllBrochureByUserId")]

        //public async Task<IActionResult> GetAllBrochureByUserId(string UserId)
        //{
        //    try
        //    {
        //        if (string.IsNullOrWhiteSpace(UserId))
        //        {
        //            return Ok(new { success = false, message = "UserId is required" });
        //        }
        //        var User = await _dbContext.Users.AnyAsync(x => x.UserID.ToString().ToLower() == UserId.ToString() && x.IsActive == true);
        //        {
        //            if (!User)
        //            {
        //                return Ok(new { success = false, message = "UserId Not Found" });
        //            }
        //        }


        //        // Fetch brochures and documents
        //        var brochure = await _dbContext.Brochure.ToListAsync();
        //        //var document = await _dbContext.DocumentMaster.ToListAsync();
        //        //var shareDetails = await _dbContext.ShareBrochure.ToListAsync();

        //        var result = (from b in brochure
        //                      where b.CreatedBy.ToString().ToLower() == UserId.ToString().ToLower()
        //                      select new
        //                      {
        //                          b.Id,
        //                          b.BrochureTitle,
        //                          b.KeyFeatures,
        //                          b.Benefits,
        //                          b.ShortDescription,
        //                          b.Technologies,
        //                          b.AboutTheProduct,
        //                          b.Category,
        //                          b.Link,
        //                          b.Badge,
        //                          b.IsActive,
        //                          b.ImgageDbPath,
        //                          b.CreatedBy,
        //                          b.CreatedOn,
        //                          b.ModifiedBy,
        //                          b.ModifiedOn,

        //                          // Documents related to this brochure
        //                          //Documents = (from dom in document
        //                          //             where dom.DocumentId == b.Id.ToString()
        //                          //             select new
        //                          //             {
        //                          //                 dom.Id,
        //                          //                 dom.DocumentType,
        //                          //                 dom.DocumentExtention,
        //                          //                 dom.DocumentName,
        //                          //                 dom.DocumentPath,
        //                          //                 dom.DocumentURL,
        //                          //                 dom.CreatedBy,
        //                          //                 dom.CreatedOn,
        //                          //                 dom.ModifiedBy,
        //                          //                 dom.ModifiedOn
        //                          //             }).ToList(),

        //                      }).OrderByDescending(x => x.CreatedOn).ToList();

        //        if (result == null)
        //            return NotFound(new { success = false, message = "Brochure not found." });

        //        return Ok(new { success = true, message = "Brochure data extracted successfully.", data = result });
        //    }
        //    catch (Exception ex)
        //    {
        //        return StatusCode(500, new { success = false, message = ex.Message });
        //    }
        //}


        [HttpGet("GetAllBrochureByUserId")]
        public async Task<IActionResult> GetAllBrochureByUserId(string UserId)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(UserId))
                {
                    return Ok(new { success = false, message = "UserId is required" });
                }

                var userExists = await _dbContext.Users
                    .AnyAsync(x => x.UserID.ToString().ToLower() == UserId.ToLower() && x.IsActive);

                if (!userExists)
                {
                    return Ok(new { success = false, message = "UserId Not Found" });
                }

                var result = await _dbContext.Brochure
                    .Where(b => b.CreatedBy.ToString().ToLower() == UserId.ToLower())
                    .OrderByDescending(b => b.CreatedOn)
                    .Select(b => new
                    {
                        b.Id,
                        b.BrochureTitle,
                        b.KeyFeatures,
                        b.Benefits,
                        b.ShortDescription,
                        b.Technologies,
                        b.AboutTheProduct,
                        b.Category,
                        b.Link,
                        b.Badge,
                        b.IsActive,
                        b.ImgageDbPath,
                        b.CreatedBy,
                        b.CreatedOn,
                        b.ModifiedBy,
                        b.ModifiedOn,

                    })
                    .ToListAsync();

                if (result == null || !result.Any())
                    return NotFound(new { success = false, message = "Brochure not found." });

                return Ok(new { success = true, message = "Brochure data extracted successfully.", data = result });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = ex.Message });
            }
        }


        [HttpGet("GetAllBrochure")]
        public async Task<IActionResult> GetAllBrochure()
        {
            try
            {
                var result = await _dbContext.Brochure
                    .AsNoTracking()
                    .OrderByDescending(b => b.CreatedOn)
                    .Select(b => new
                    {
                        b.Id,
                        b.BrochureTitle,
                        b.KeyFeatures,
                        b.Benefits,
                        b.ShortDescription,
                        b.Technologies,
                        b.AboutTheProduct,
                        b.Category,
                        b.Link,
                        b.Badge,
                        b.IsActive,
                        b.ImgageDbPath,
                        b.CreatedBy,
                        b.CreatedOn,
                        b.ModifiedBy,
                        b.ModifiedOn,

                    })
                    .ToListAsync();

                return Ok(new { success = true, message = "Brochure Data Extracted Successfully", data = result });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpGet("GetBrochureById")]
        public async Task<IActionResult> GetAllBrochure(int Id)
        {
            try
            {
                var result = await _dbContext.Brochure
                    .Where(b => b.Id == Id)
                    .Select(b => new
                    {
                        b.Id,
                        b.BrochureTitle,
                        b.KeyFeatures,
                        b.Benefits,
                        b.ShortDescription,
                        b.Technologies,
                        b.AboutTheProduct,
                        b.Category,
                        b.Link,
                        b.Badge,
                        b.IsActive,
                        b.ImgageDbPath,
                        b.CreatedBy,
                        b.CreatedOn,
                        b.ModifiedBy,
                        b.ModifiedOn,
                        Documents = _dbContext.DocumentMaster
                            .Where(dom => dom.DocumentId == b.Id.ToString())
                            .Select(dom => new
                            {
                                dom.Id,
                                dom.DocumentType,
                                dom.DocumentExtention,
                                dom.DocumentName,
                                dom.DocumentPath,
                                dom.DocumentURL,
                                dom.CreatedBy,
                                dom.CreatedOn,
                                dom.ModifiedBy,
                                dom.ModifiedOn
                            }).ToList(),
                        RecentShares = _dbContext.ShareBrochure
                            .Where(s => s.BrochureId == b.Id)
                            .OrderByDescending(s => s.CreatedOn)
                            .Take(5)
                            .Select(s => new
                            {
                                s.Id,
                                s.From,
                                s.To,
                                s.Subject,
                                s.Message,
                                s.SharedBy,
                                s.Status,
                                s.CreatedOn,
                                s.ModifiedOn
                            }).ToList()
                    })
                    .FirstOrDefaultAsync();

                if (result == null)
                    return NotFound(new { success = false, message = "Brochure not found." });

                return Ok(new { success = true, message = "Brochure data extracted successfully.", data = result });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = ex.Message });
            }
        }


        [HttpPost("DeleteBrochureById")]
        public async Task<IActionResult> DeleteBrochureById(int id, string? UserId)
        {
            try
            {
                if (id <= 0)
                {
                    return Ok(new { Success = false, Message = "Valid ID is required" });
                }

                if (string.IsNullOrWhiteSpace(UserId))
                {
                    return Ok(new { Success = false, Message = "UserId is required" });
                }

                var userExists = await _dbContext.Users
                    .AnyAsync(x => x.UserID.ToString().ToLower() == UserId.ToLower() && x.IsActive);
                if (!userExists)
                {
                    return Ok(new { Success = false, Message = "UserId Not Found" });
                }

                var existingBrochure = await _dbContext.Brochure
                    .FirstOrDefaultAsync(b => b.Id == id);

                if (existingBrochure == null)
                {
                    return NotFound(new { Success = false, Message = "Brochure not found" });
                }

                var relatedDocuments = _dbContext.DocumentMaster
                    .Where(d => d.DocumentId == id.ToString() && d.DocumentType == "BrochureAttachments");

                _dbContext.DocumentMaster.RemoveRange(relatedDocuments);

                _dbContext.Brochure.Remove(existingBrochure);

                await _dbContext.SaveChangesAsync();

                return Ok(new { Success = true, Message = "Brochure deleted successfully" });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }


        #endregion


        #region ShareBrochure releatd API's
        // POST: api/Brochure/ShareBrochure
        [HttpPost("ShareBrochure")]
        public async Task<IActionResult> ShareBrochure([FromBody] ShareBrochureDTO dto)
        {
            if (dto == null)
                return BadRequest(new { success = false, message = "Invalid brochure data." });

            try
            {
                // Map DTO to Entity
                var entity = new ShareBrochure
                {
                    BrochureId = dto.BrochureId,
                    From = dto.From,
                    To = dto.To,
                    Subject = dto.Subject,
                    Message = dto.Message,
                    SharedBy = dto.SharedBy,
                    Status = "Pending",
                    CreatedBy = dto.CreatedBy,
                    CreatedOn = DateTime.UtcNow,
                    ModifiedBy = dto.ModifiedBy,
                    ModifiedOn = DateTime.UtcNow
                };

                _dbContext.ShareBrochure.Add(entity);
                await _dbContext.SaveChangesAsync();

                // Send email notification
                // Send email notification
                bool emailSent = await SendShareBrochureEmail(entity);
                entity.Status = emailSent ? "Delivered" : "Failed";
                entity.ModifiedOn = DateTime.UtcNow;

                // Update the status in the database
                await _dbContext.SaveChangesAsync();

                // Return 200 OK in all cases, with different message
                string message = emailSent
                    ? "Brochure shared successfully and email sent."
                    : "Brochure shared successfully, but email sending failed.";

                return Ok(new { success = true, message });

            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = ex.Message });
            }
        }

        // -------------------------------------------------------------------
        // Email Sending Method
        // -------------------------------------------------------------------
        //private async Task<bool> SendShareBrochureEmail(ShareBrochure shareBrochure)
        //{
        //    try
        //    {
        //        var ec = _dbContext.EmailConfiguration.FirstOrDefault(k => k.IsActive && k.ID == 1);
        //        if (ec == null)
        //            throw new Exception("Email configuration not found.");

        //        string subject = shareBrochure.Subject ?? "Brochure Shared With You";

        //        // 🧩 Get brochure-related document(s)
        //        var brochureDocs = _dbContext.DocumentMaster
        //            .Where(d => d.DocumentId == shareBrochure.BrochureId.ToString() && d.DocumentType == "BrochureAttachments")
        //            .ToList();

        //        var link = _dbContext.Brochure
        //            .Where(x => x.Link != null)  // Ensure the Link is not null
        //            .Select(x => x.Link)
        //            .FirstOrDefault();  // Get the first available link (assuming only one is needed)

        //        string brochureLink;

        //        if (brochureDocs != null && brochureDocs.Any())
        //        {
        //            // If multiple documents exist, take the first one and fix path
        //            brochureLink = brochureDocs.First().DocumentURL.Replace("\\", "/");
        //        }
        //        else if (!string.IsNullOrEmpty(link))  // If a link is found in Brochure table
        //        {
        //            brochureLink = link;
        //        }
        //        else
        //        {
        //            // Fallback to default URL if no brochure link found
        //            brochureLink = _configuration["DefaultBrochureURL"] ?? "#";
        //        }


        //        // 🧩 Build HTML Email Template
        //        var sb = new StringBuilder();
        //        sb.Append($@"
        //<div style='font-family:Segoe UI, sans-serif; padding:20px; background-color:#f9f9f9;'>
        //    <div style='max-width:600px; margin:auto; background:#ffffff; border-radius:8px; box-shadow:0 0 10px rgba(0,0,0,0.1); padding:20px;'>
        //        <h2 style='color:#0078D4; text-align:center;'>📄 Brochure Shared With You</h2>
        //        <p style='font-size:14px; color:#333;'>Hello <strong>{shareBrochure.To}</strong>,</p>
        //        <p style='font-size:14px; color:#333;'>{shareBrochure.Message ?? "Please find the shared brochure details below."}</p>

        //        <div style='margin:20px 0; text-align:center;'>
        //            <a href='{brochureLink}' target='_blank' style='background-color:#0078D4; color:white; padding:10px 20px; border-radius:5px; text-decoration:none;'>View Brochure</a>
        //        </div>

        //        <p style='font-size:13px; color:#555;'>Best regards,<br/><strong>Admin</strong></p>
        //        <hr style='border:none; border-top:1px solid #ddd; margin-top:20px;'/>
        //        <p style='font-size:10px; color:#888; text-align:center;'>
        //            Sensitivity: Internal & Restricted<br/>
        //            This email and any attachments are confidential. If you are not the intended recipient, please delete it immediately.
        //        </p>
        //    </div>
        //</div>");

        //        // 🧩 Send the email
        //        using (var client = new SmtpClient(ec.ServerAddress))
        //        {
        //            client.Port = int.Parse(ec.OutgoingPort);
        //            client.EnableSsl = true;
        //            client.UseDefaultCredentials = false;
        //            client.Credentials = new NetworkCredential(ec.MailAddress, ec.Password);
        //            client.Timeout = 60000;

        //            var mail = new MailMessage(ec.MailAddress, shareBrochure.To, subject, sb.ToString())
        //            {
        //                BodyEncoding = Encoding.UTF8,
        //                IsBodyHtml = true
        //            };

        //            ServicePointManager.ServerCertificateValidationCallback = (s, c, ch, e) => true;
        //            await client.SendMailAsync(mail);
        //        }

        //        Log.DataLog(shareBrochure.To, $"Email sent successfully to {shareBrochure.To}", "ShareBrochureEmail");
        //        return true;
        //    }
        //    catch (Exception ex)
        //    {
        //        Log.Error(shareBrochure.To, $"SendShareBrochureEmail Exception: {ex.Message}", "ShareBrochureEmail");
        //        return false;
        //    }
        //}


        private async Task<bool> SendShareBrochureEmail(ShareBrochure shareBrochure)
        {
            try
            {
                var ec = _dbContext.EmailConfiguration.FirstOrDefault(k => k.IsActive && k.ID == 1);
                if (ec == null)
                    throw new Exception("Email configuration not found.");

                string subject = shareBrochure.Subject ?? "Brochure Shared With You";

                // Determine the brochure's file link (business logic unchanged)
                var brochureDocs = _dbContext.DocumentMaster
                    .Where(d => d.DocumentId == shareBrochure.BrochureId.ToString() && d.DocumentType == "BrochureAttachments")
                    .ToList();

                var link = _dbContext.Brochure
                    .Where(x => x.Link != null)
                    .Select(x => x.Link)
                    .FirstOrDefault();

                string brochureLink;
                if (brochureDocs != null && brochureDocs.Any())
                {
                    brochureLink = brochureDocs.First().DocumentURL.Replace("\\", "/");
                }
                else if (!string.IsNullOrEmpty(link))
                {
                    brochureLink = link;
                }
                else
                {
                    brochureLink = _configuration["DefaultBrochureURL"] ?? "#";
                }

                // Build an HTML email body matching 'Exciting Update: New Team Member Joining!' layout and style
                var sb = new StringBuilder();
                sb.Append($@"
    <div style='max-width:1000px; margin:auto; background:#fff; border-radius:10px; box-shadow:0 2px 8px rgba(0,0,0,0.04); padding:12px;'>
        <p style='font-size:15px; color:#222; margin-top:24px;'>Dear <b>{shareBrochure.To}</b>,</p>
        <p style='font-size:15px; color:#222; margin-bottom:16px;'>{shareBrochure.Message ?? "I'm pleased to share our latest brochure as an attachment to this email. Let us know if you have any questions!"}</p>
        <p style='font-size:14px; color:#555; margin-bottom:34px;'>Please find the brochure attached to this mail. Make sure to check out the document for full details.</p>
        <p style='font-size:13px; color:#888;'>Best regards,<br />Brochure Management Admin</p>
        <hr style='border:none; border-top:1px solid #eaeaea; margin:22px 0;'/>
        <p style='font-size:11px; color:#aaa; text-align:center;'>
            Sensitivity: Internal & Restricted<br/>
            This email and any attachments are confidential. If you are not the intended recipient, please delete it immediately.
        </p>
    </div>");

                // Download brochure file (attach to email)
                Attachment brochureAttachment = null;
                string fileName = "Brochure";
                try
                {
                    if (!string.IsNullOrEmpty(brochureLink) && brochureLink != "#" && brochureLink != null)
                    {
                        var httpClient = new HttpClient();

                        if (brochureLink.StartsWith("http", StringComparison.OrdinalIgnoreCase))
                        {
                            // For remote URLs
                            var stream = await httpClient.GetStreamAsync(brochureLink);
                            // Try to get filename from URL or set default
                            fileName = brochureLink.Split('/').LastOrDefault() ?? "Brochure.pdf";
                            brochureAttachment = new Attachment(stream, fileName);
                        }
                        else
                        {
                            // For local file paths (ensure file exists before opening)
                            //if (File.Exists(brochureLink))
                            //{
                            //    var stream = new FileStream(brochureLink, FileMode.Open, FileAccess.Read);
                            //    fileName = Path.GetFileName(brochureLink) ?? "Brochure.pdf";
                            //    brochureAttachment = new Attachment(stream, fileName);
                            //}
                        }
                    }
                }
                catch (Exception ex)
                {
                    // Optional: log download/attachment failure, but don't block email send
                    Log.Error(shareBrochure.To, $"Brochure attachment error: {ex.Message}", "ShareBrochureEmail");
                }

                // Send email
                using (var client = new SmtpClient(ec.ServerAddress))
                {
                    client.Port = int.Parse(ec.OutgoingPort);
                    client.EnableSsl = true;
                    client.UseDefaultCredentials = false;
                    client.Credentials = new NetworkCredential(ec.MailAddress, ec.Password);
                    client.Timeout = 60000;

                    var mail = new MailMessage(ec.MailAddress, shareBrochure.To, subject, sb.ToString())
                    {
                        BodyEncoding = Encoding.UTF8,
                        IsBodyHtml = true
                    };

                    // Attach brochure if available
                    if (brochureAttachment != null)
                    {
                        mail.Attachments.Add(brochureAttachment);
                    }

                    ServicePointManager.ServerCertificateValidationCallback = (s, c, ch, e) => true;
                    await client.SendMailAsync(mail);
                }

                Log.DataLog(shareBrochure.To, $"Email sent successfully to {shareBrochure.To}", "ShareBrochureEmail");
                return true;
            }
            catch (Exception ex)
            {
                Log.Error(shareBrochure.To, $"SendShareBrochureEmail Exception: {ex.Message}", "ShareBrochureEmail");
                return false;
            }
        }





        // -------------------------------------------------------------------
        // GET: api/Brochure/GetAllSharedBrochure
        // -------------------------------------------------------------------
        [HttpGet("GetAllSharedBrochure")]
        public async Task<IActionResult> GetAllSharedBrochure()
        {
            try
            {
                var result = await _dbContext.ShareBrochure
                    .OrderByDescending(x => x.CreatedOn)
                    .Select(sb => new
                    {
                        sb.Id,
                        sb.BrochureId,
                        sb.From,
                        sb.To,
                        sb.Subject,
                        sb.Message,
                        sb.SharedBy,
                        sb.Status,
                        sb.CreatedOn,
                        sb.ModifiedOn
                    })
                    .ToListAsync();

                return Ok(new { success = true, message = "Shared brochure data retrieved successfully.", data = result });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = ex.Message });
            }
        }

        [HttpGet("GetSharedLogsByshareid/{shareid}")]
        public async Task<IActionResult> GetSharedLogsByshareid(int shareid)
        {
            try
            {
                var result = await (from sb in _dbContext.ShareBrochure
                                    join b in _dbContext.Brochure on sb.BrochureId equals b.Id into bgroup
                                    from b in bgroup.DefaultIfEmpty()
                                    where sb.Id == shareid
                                    orderby sb.CreatedOn descending
                                    select new
                                    {
                                        sb.Id,
                                        sb.BrochureId,
                                        BrochureTitle = b != null ? b.BrochureTitle : null, // include title if exists
                                        sb.From,
                                        sb.To,
                                        sb.Subject,
                                        sb.Message,
                                        sb.SharedBy,
                                        sb.Status,
                                        sb.CreatedOn,
                                        sb.ModifiedOn
                                    }).ToListAsync();

                if (result == null || !result.Any())
                    return NotFound(new { success = false, message = "No shared log found for this Share ID." });

                return Ok(new { success = true, message = "Shared brochure data retrieved successfully.", data = result });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = ex.Message });
            }
        }


        // -------------------------------------------------------------------
        // GET: api/Brochure/GetSharedBrochureById/{brochureId}
        // -------------------------------------------------------------------
        [HttpGet("GetSharedBrochureById/{brochureId}")]
        public async Task<IActionResult> GetSharedBrochureById(int brochureId)
        {
            try
            {
                var result = await (from sb in _dbContext.ShareBrochure
                                    join u in _dbContext.Users on sb.SharedBy equals u.UserID.ToString().ToLower()
                                    join b in _dbContext.Brochure on sb.BrochureId equals b.Id
                                    where sb.BrochureId == brochureId
                                    orderby sb.CreatedOn descending
                                    select new
                                    {
                                        sb.Id,
                                        sb.BrochureId,
                                        BrochureTitle = b.BrochureTitle, // include brochure title
                                        SharedName = $"{u.FirstName} {u.LastName}",
                                        sb.From,
                                        sb.To,
                                        sb.Subject,
                                        sb.Message,
                                        sb.SharedBy,
                                        sb.Status,
                                        sb.CreatedOn,
                                        sb.ModifiedOn
                                    }).ToListAsync();

                if (result == null || !result.Any())
                    return NotFound(new { success = false, message = "No share details found for this brochure." });

                return Ok(new { success = true, message = "Share details retrieved successfully.", data = result });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = ex.Message });
            }
        }


        #endregion



    }
}
