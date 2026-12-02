import { Comments, Medias } from "@prisma/client";
import prisma from "../../db";
import PrismaQueryBuilder from "../../builder/PrismaQueryBuilder";

/**
 * Creates a new media in the database.
 * @param userId - The ID of the employee who create data.
 * @param payload - The media data to be created.
 * @returns The created media record.
 */
async function create(userId: string, payload: Medias) {
  const { uploaderId, ...rest } = payload;
  // Create a new medias record in the database
  const result = await prisma.medias.create({
    data: {
      uploaderId: userId,
      ...rest
    } // Pass the constructed medias information
  });

  // Return the created medias record
  return result;
}

/**
 * Retrieves all medias records based on dynamic query parameters.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfo(query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.medias.findMany(args), // Method to find many medias records
      count: (args) => prisma.medias.count(args),       // Method to count medias records
    },
    query // Pass the query parameters to the query builder
  );

  // Define the relations to include in the query result
  const include = {
    comments: {
      include: {
        commenter: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profileImage: true
          }
        }
      }
    },
    uploader: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
        profileImage: true
      }
    }
  };

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(['title', 'description', 'keyword', 'uploader.firstName', 'uploader.lastName'])
    .filter()                   // Apply filters based on the query parameters
    .sort()                     // Apply sorting based on the query parameters
    .paginate()                 // Apply pagination based on the query parameters
    .includeRelations(include)  // Include specified relations in the result
    .findMany();                // Execute the query to retrieve the data

  // Retrieve metadata about the query such as total count
  const meta = await queryBuilder.metaData();

  // Return the result set and metadata
  return { result, meta };
}

/**
 * Retrieves a single medias record by its ID.
 * @param mediasId - The ID of the medias to retrieve.
 * @returns The medias record, including related data.
 */
async function singleInfo(mediasId: string) {
  // Find a single medias record by ID, throwing an error if not found
  const result = await prisma.medias.findUniqueOrThrow({
    where: { id: mediasId }, // Filter by medias ID
    include: {
      comments: {
        include: {
          commenter: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profileImage: true
            }
          }
        }
      },
      uploader: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          profileImage: true
        }
      }
    }
  });

  // Return the found medias record
  return result;
}

/**
 * Updates an existing media record with new data.
 * @param userId - The ID of the user who try to update data.
 * @param mediaId - The ID of the media to update.
 * @param payload - The partial media data to update.
 * @returns The updated media record.
 */
async function edit(
  userId: string,
  mediaId: string,
  payload: Partial<Medias>
) {
  const result = await prisma.medias.update({
    where: {
      id: mediaId,
      uploaderId: userId
    },
    data: payload
  });

  return result;
}

/**
 * Creates a new media comment in the database.
 * @param userId - The ID of the employee who create media comment data.
 * @param mediaIdToCom - The ID of the media add to comment.
 * @param payload - The media comment data to be created.
 * @returns The created media comment record.
 */
async function addComment(userId: string, mediaIdToCom: string, payload: Comments) {
  const { commenterId, mediaId, ...rest } = payload;

  const result = await prisma.comments.create({
    data: {
      commenterId: userId,
      mediaId: mediaIdToCom,
      ...rest
    }
  });

  return result;
}

/**
 * Delete an existing media comment record.
 * @param userId - The ID of the user who try to delete comment data.
 * @param commentId - The ID of the commentId to delete.
 * @returns The delete comment record.
 */
async function deleteComment(userId: string, commentId: string) {
  const result = await prisma.comments.delete({
    where: {
      id: commentId,
      commenterId: userId
    }
  });

  return result;
}

/**
 * Delete an existing media record.
 * @param userId - The ID of the user who try to delete data.
 * @param mediaId - The ID of the media to delete.
 * @returns The updated media record.
 */
async function deleteSingle(userId: string, mediaId: string) {
  const mediaData = await prisma.medias.findUniqueOrThrow({
    where: {
      id: mediaId,
      uploaderId: userId
    }
  });

  const result = await prisma.$transaction(async (tx) => {
    const comments = await tx.comments.deleteMany({
      where: {
        mediaId: mediaData.id
      }
    });

    const media = await tx.medias.delete({
      where: {
        id: mediaId,
        uploaderId: userId
      }
    });

    return {
      ...media,
      comments
    };
  });

  return result;
}

export const MediaService = {
  create,
  allInfo,
  singleInfo,
  edit,
  addComment,
  deleteComment,
  deleteSingle
};
