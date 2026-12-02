import { TProjectGalleryComment, TProjectGalleryCreate } from "../../types/projectGalleries.type";
import prisma from "../../db";
import PrismaQueryBuilder from "../../builder/PrismaQueryBuilder";

/**
 * Create a new project gallery.
 * @param uploaderId - The ID of the uploader.
 * @param payload - The data to create the project gallery.
 * @returns The created project gallery with related project and uploader details.
 */
async function create(uploaderId: string, payload: TProjectGalleryCreate) {
  // Combine the payload with the uploader's ID
  const uploaderData = {
    ...payload,
    uploaderId
  };

  // Create the project gallery and include related project and uploader user details
  const result = await prisma.projectGallery.create({
    data: uploaderData,
    include: {
      project: true,
      uploader: {
        select: {
          firstName: true,
          lastName: true,
          profileImage: true,
          email: true,
          role: true
        }
      }
    }
  });

  return result;
}

/**
 * Get all project galleries with optional filters, sorting, and pagination.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns The list of project galleries and metadata.
 */
async function all(query: Record<string, unknown>) {
  // Initialize PrismaQueryBuilder to handle dynamic query construction
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.projectGallery.findMany(args), // Method for retrieving multiple records
      count: (args) => prisma.projectGallery.count(args),       // Method for counting records
    },
    query // Pass the query object containing filter, sort, and pagination parameters
  );

  // Define the fields that will be used for searching
  const searchTerm = ['title'];

  // Define the relationships to include in the result set
  const include = {
    project: true,
    uploader: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
        profileImage: true,
        email: true,
        role: true
      }
    },
    comments: true
  };

  // Build and execute the query dynamically
  const result = await queryBuilder
    .search(searchTerm)         // Apply search filtering
    .sort()                     // Apply sorting
    .paginate()                 // Apply pagination
    .includeRelations(include)  // Include relations in the result set
    .findMany();                // Execute the query

  // Fetch additional metadata such as total record count
  const meta = await queryBuilder.metaData();

  return { result, meta };
}

/**
 * Get a single project gallery by its ID.
 * @param id - The ID of the project gallery.
 * @returns The project gallery with related project and uploader details.
 */
async function single(id: string) {
  // Find a single project gallery by ID, including related project and uploader details
  const result = await prisma.projectGallery.findUniqueOrThrow({
    where: { id },
    include: {
      project: true,
      uploader: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          profileImage: true,
          email: true,
          role: true
        }
      },
      comments: {
        select: {
          id: true,
          comment: true,
          commenter: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profileImage: true,
              email: true,
              role: true
            }
          }
        }
      }
    }
  });

  return result;
}

/**
 * Add a comment to a project gallery.
 * @param galleryId - The ID of the project gallery.
 * @param payload - The comment data to add to the gallery.
 * @returns The updated project gallery with the new comment.
 */
async function addComment(userId: string, galleryIdToCom: string, payload: TProjectGalleryComment) {
  // Filter out null comments to avoid invalid data
  const { commenterId, projectGalleryId, ...rest } = payload;

  const result = await prisma.comments.create({
    data: {
      commenterId: userId,
      projectGalleryId: galleryIdToCom,
      ...rest
    }
  });

  return result;
}

/**
 * Delete a project gallery by its ID.
 * @param id - The ID of the project gallery to delete.
 * @returns The deleted project gallery with related project and uploader details.
 */
async function deleteGallery(userId: string, projectGalleryId: string) {
  const projectGalleryData = await prisma.projectGallery.findUniqueOrThrow({
    where: {
      id: projectGalleryId,
      uploaderId: userId
    }
  });

  // Delete the project gallery by its ID and include related project and uploader details
  const result = await prisma.$transaction(async (tx) => {
    const comments = await tx.comments.deleteMany({
      where: {
        projectGalleryId: projectGalleryData.id
      }
    });

    const projectGallery = await tx.projectGallery.delete({
      where: {
        id: projectGalleryId,
        uploaderId: userId
      }
    });

    return {
      ...projectGallery,
      comments
    };
  });

  return result;
}

// Export the service functions for use in other parts of the application
export const ProjectGalleryService = {
  create,
  all,
  single,
  addComment,
  deleteGallery
};
