//using AuthApplication.Models;
//using BrochureManagementApplication.Services;

using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Logging;
using Microsoft.IdentityModel.Tokens;
//using Microsoft.SqlServer.Management.Smo;
using System.Diagnostics.Metrics;
//using BrochureManagementApplication.DbContexts;
using BrochureManagementApplication.Models;
using WarehouseManagementSystem.DbContexts;
using DMSAPI.Services;

namespace AdminAPI.Controllers
{
    [ApiController]
    [Route("api/MasterController")]
    public class MasterController : Controller
    {
        private readonly AppDbContext _dbContext;
        //private readonly DocumentService _documentservices;

        public MasterController(AppDbContext dbContext)
        {
            _dbContext = dbContext;
            //_documentservices = documentService;
        }


        #region Category Masters API's

        [HttpPost("CreateCategoryMaster")]
        public async Task<IActionResult> CreateCategoryMaster([FromBody] CategoryDto categoryDto)
        {
            try
            {
                if(categoryDto.Name == "string")
                {
                    return Ok(new { success = true, message = "Category Name is required" });
                }

                if (!ModelState.IsValid)
                {
                    return Ok(new { Success = false, Message = "Invalid data", Errors = ModelState });
                }


                var existingCategory = await _dbContext.Category
                    .AnyAsync(c => c.Name.ToLower() == categoryDto.Name.ToLower());
                if (existingCategory)
                {
                    return Ok(new { Success = false, Message = "Category already exists" });
                }

                var category = new Category
                {
                    Name = categoryDto.Name,
                    IsActive = categoryDto.IsActive ?? true,
                    CreatedBy = categoryDto.CreatedBy,
                    CreatedOn = DateTime.Now
                };

                _dbContext.Category.Add(category);
                await _dbContext.SaveChangesAsync();

                Log.DataLog(category.Id.ToString(),
                    $"Category created successfully with Name: '{category.Name}' by '{category.CreatedBy}'",
                    "Masters Log");

                return Ok(new { Success = true, Message = "Category created successfully", Data = category});
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpPut("UpdateCategoryMaster")]
        public async Task<IActionResult> UpdateCategoryMaster([FromBody] CategoryDto categoryDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return Ok(new { Success = false, Message = "Invalid data", Errors = ModelState });
                }

                if (categoryDto.Id <= 0)
                {
                    return Ok(new { Success = false, Message = "Valid ID is required" });
                }

                if (string.IsNullOrEmpty(categoryDto.Name) || categoryDto.Name == "string")
                {
                    return Ok(new { Success = false, Message = "Category Name is required" });
                }

                var allCategories = await _dbContext.Category.ToListAsync();

                var existingCategory = allCategories
                    .FirstOrDefault(c => c.Id == categoryDto.Id && c.IsActive == true);

                var duplicateCategory = allCategories
                    .FirstOrDefault(c => c.Name.ToLower() == categoryDto.Name.ToLower() && c.Id != categoryDto.Id);

                if (duplicateCategory != null)
                {
                    return Ok(new { Success = false, Message = "Category name already exists" });
                }

                if (existingCategory == null)
                {
                    return NotFound(new { Success = false, Message = "Category not found or inactive" });
                }

                existingCategory.Name = categoryDto.Name;
                existingCategory.IsActive = categoryDto.IsActive ?? true;
                existingCategory.ModifiedBy = categoryDto.ModifiedBy;
                existingCategory.ModifiedOn = DateTime.Now;

                _dbContext.Category.Update(existingCategory);
                await _dbContext.SaveChangesAsync();

                Log.DataLog(categoryDto.Id.ToString(),
                    $"Category updated successfully with Name: '{categoryDto.Name}' by '{categoryDto.ModifiedBy}'",
                    "Category Log");

                return Ok(new { Success = true, Message = "Category updated successfully" });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpGet("GetAllCategories")]
        public async Task<IActionResult> GetAllCategories()
        {
            try
            {
                var categories = await _dbContext.Category.ToListAsync();

                var result = (from c in categories
                              select new
                              {
                                  c.Id,
                                  c.Name,
                                  c.IsActive,
                                  c.CreatedBy,
                                  c.CreatedOn,
                                  c.ModifiedBy,
                                  c.ModifiedOn
                              })
                              .OrderByDescending(x => x.CreatedOn)
                              .ToList();

                return Ok(new { Success = true, Data = result, Message = "Categories retrieved successfully" });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpGet("GetCategoryById")]
        public async Task<IActionResult> GetCategoryById(int id)
        {
            try
            {
                if (id <= 0)
                {
                    return Ok(new { Success = false, Message = "Valid Id is required" });
                }

                var categoryExists = await _dbContext.Category.AnyAsync(c => c.Id == id);
                if (!categoryExists)
                {
                    return Ok(new { Success = false, Message = "Id not found" });
                }

                var categories = await _dbContext.Category.ToListAsync();
                var result = (from c in categories
                              where c.Id == id
                              select new
                              {
                                  c.Id,
                                  c.Name,
                                  c.IsActive,
                                  c.CreatedBy,
                                  c.CreatedOn,
                                  c.ModifiedBy,
                                  c.ModifiedOn
                              })
                              .OrderByDescending(x => x.CreatedOn)
                              .ToList();

                return Ok(new { Success = true, Message = "Category details retrieved successfully", Data = result });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpPost("DeleteCategoryById")]
        public async Task<IActionResult> DeleteCategoryById(int id, string? UserId)
        {
            try
            {
                if (id <= 0)
                {
                    return Ok(new { Success = false, Message = "Valid ID is required" });
                }

                if (string.IsNullOrWhiteSpace(UserId))
                {
                    return Ok(new { success = false, message = "UserId is required" });
                }
                var User = await _dbContext.Users.AnyAsync(x => x.UserID.ToString().ToLower() == UserId.ToString() && x.IsActive == true);
                {
                    if (!User)
                    {
                        return Ok(new { success = false, message = "UserId Not Found" });
                    }
                }

                var existingCategory = await _dbContext.Category
                    .FirstOrDefaultAsync(c => c.Id == id);

                if (existingCategory == null)
                {
                    return NotFound(new { Success = false, Message = "Category not found" });
                }

                _dbContext.Category.Remove(existingCategory);
                await _dbContext.SaveChangesAsync();


                return Ok(new { Success = true, Message = "Category deleted successfully" });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        #endregion


        #region Technologies Masters API's

        [HttpPost("CreateTechnologiesMaster")]
        public async Task<IActionResult> CreateTechnologiesMaster([FromBody] TechnologiesDto dto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return Ok(new { Success = false, Message = "Invalid data", Errors = ModelState });
                }

                if (string.IsNullOrEmpty(dto.Skills) || dto.Skills == "string")
                {
                    return Ok(new { Success = false, Message = "Skills name is required" });
                }

                var existingTechnology = await _dbContext.Technologies
                    .AnyAsync(t => t.Skills.ToLower() == dto.Skills.ToLower());
                if (existingTechnology)
                {
                    return Ok(new { Success = false, Message = "Technology already exists" });
                }

                var technology = new Technologies
                {
                    Skills = dto.Skills,
                    IsActive = dto.IsActive ?? true,
                    CreatedBy = dto.CreatedBy,
                    CreatedOn = DateTime.Now
                };

                _dbContext.Technologies.Add(technology);
                await _dbContext.SaveChangesAsync();

                Log.DataLog(technology.Id.ToString(),
                    $"Technology created successfully with Skills: '{technology.Skills}' by '{technology.CreatedBy}'",
                    "Technologies Log");

                return Ok(new { Success = true, Message = "Technology created successfully", Data = technology.Id });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpPut("UpdateTechnologiesMaster")]
        public async Task<IActionResult> UpdateTechnologiesMaster([FromBody] TechnologiesDto dto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return Ok(new { Success = false, Message = "Invalid data", Errors = ModelState });
                }

                if (dto.Id <= 0)
                {
                    return Ok(new { Success = false, Message = "Valid ID is required" });
                }

                if (string.IsNullOrEmpty(dto.Skills) || dto.Skills == "string")
                {
                    return Ok(new { Success = false, Message = "Skills name is required" });
                }

                var allTechnologies = await _dbContext.Technologies.ToListAsync();

                var existingTechnology = allTechnologies
                    .FirstOrDefault(t => t.Id == dto.Id && t.IsActive == true);

                var duplicateTechnology = allTechnologies
                    .FirstOrDefault(t => t.Skills.ToLower() == dto.Skills.ToLower() && t.Id != dto.Id);

                if (duplicateTechnology != null)
                {
                    return Ok(new { Success = false, Message = "Skills name already exists" });
                }

                if (existingTechnology == null)
                {
                    return NotFound(new { Success = false, Message = "Technology not found or inactive" });
                }

                existingTechnology.Skills = dto.Skills;
                existingTechnology.IsActive = dto.IsActive ?? true;
                existingTechnology.ModifiedBy = dto.ModifiedBy;
                existingTechnology.ModifiedOn = DateTime.Now;

                _dbContext.Technologies.Update(existingTechnology);
                await _dbContext.SaveChangesAsync();

                Log.DataLog(dto.Id.ToString(),
                    $"Technology updated successfully with Skills: '{dto.Skills}' by '{dto.ModifiedBy}'",
                    "Technologies Log");

                return Ok(new { Success = true, Message = "Technology updated successfully" });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpGet("GetAllTechnologies")]
        public async Task<IActionResult> GetAllTechnologies()
        {
            try
            {
                var technologies = await _dbContext.Technologies.ToListAsync();

                var result = (from t in technologies
                              select new
                              {
                                  t.Id,
                                  t.Skills,
                                  t.IsActive,
                                  t.CreatedBy,
                                  t.CreatedOn,
                                  t.ModifiedBy,
                                  t.ModifiedOn
                              })
                              .OrderByDescending(x => x.CreatedOn)
                              .ToList();

                return Ok(new { Success = true, Data = result, Message = "Technologies retrieved successfully" });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpGet("GetTechnologyById")]
        public async Task<IActionResult> GetTechnologyById(int id)
        {
            try
            {
                if (id <= 0)
                {
                    return Ok(new { Success = false, Message = "Valid Id is required" });
                }

                var technologyExists = await _dbContext.Technologies.AnyAsync(t => t.Id == id);
                if (!technologyExists)
                {
                    return Ok(new { Success = false, Message = "Id not found" });
                }

                var technologies = await _dbContext.Technologies.Where(t => t.Id == id)
                    .OrderByDescending(t => t.CreatedOn)
                    .Select(t => new
                    {
                        t.Id,
                        t.Skills,
                        t.IsActive,
                        t.CreatedBy,
                        t.CreatedOn,
                        t.ModifiedBy,
                        t.ModifiedOn
                    })
                    .ToListAsync();

                return Ok(new { Success = true, Message = "Technology details retrieved successfully", Data = technologies });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        [HttpPost("DeleteTechnologyById")]
        public async Task<IActionResult> DeleteTechnologyById(int id, string? UserId)
        {
            try
            {
                if (id <= 0)
                {
                    return Ok(new { Success = false, Message = "Valid ID is required" });
                }

                if (string.IsNullOrWhiteSpace(UserId))
                {
                    return Ok(new { success = false, message = "UserId is required" });
                }
                var User = await _dbContext.Users.AnyAsync(x => x.UserID.ToString().ToLower() == UserId.ToString() && x.IsActive == true);
                {
                    if (!User)
                    {
                        return Ok(new { success = false, message = "UserId Not Found" });
                    }
                }

                var existingTechnology = await _dbContext.Technologies
                    .FirstOrDefaultAsync(t => t.Id == id);

                if (existingTechnology == null)
                {
                    return NotFound(new { Success = false, Message = "Technology not found" });
                }

                _dbContext.Technologies.Remove(existingTechnology);
                await _dbContext.SaveChangesAsync();

                return Ok(new { Success = true, Message = "Technology deleted successfully" });
            }
            catch (Exception ex)
            {
                return Ok(new { Success = false, Message = ex.Message });
            }
        }

        #endregion
    }
}
