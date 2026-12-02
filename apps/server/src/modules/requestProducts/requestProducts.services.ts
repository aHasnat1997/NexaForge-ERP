import prisma from "../../db";
import PrismaQueryBuilder from "../../builder/PrismaQueryBuilder";
import { TRequestProductsCreate, TRequestProductsUpdate } from "../../types/requestProducts.type";
import { ProjectService } from "../projects/projects.services";

/**
 * Creates a new requestProduct in the database.
 * @param userId - The ID of the employee who create data.
 * @param payload - The requestProduct data to be created.
 * @returns The created requestProduct record.
 */
async function create(userId: string, payload: TRequestProductsCreate) {
  // Create a new requestProducts record in the database
  const result = await prisma.requestProducts.create({
    data: {
      ...payload,
      requestEmployeeId: userId,
    } // Pass the constructed requestProducts information
  });

  // Return the created requestProducts record
  return result;
}

/**
 * Retrieves all requestProducts records based on dynamic query parameters.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfo(query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.requestProducts.findMany(args), // Method to find many requestProducts records
      count: (args) => prisma.requestProducts.count(args),       // Method to count requestProducts records
    },
    query // Pass the query parameters to the query builder
  );

  // Define the relations to include in the query result
  const include = {
    admin: {
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true
          }
        }
      }
    },
    employee: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        engineers: true,
        projectManagers: true
      }
    },
    product: true,
    project: true
  };

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(['description', 'product.equipmentName', 'project.projectName', 'employee.firstName', 'employee.lastName'])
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
 * Retrieves all requestProducts records for employee based on dynamic query parameters and userId.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfoOfEmployee(userId: string, query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.requestProducts.findMany(args), // Method to find many requestProducts records
      count: (args) => prisma.requestProducts.count(args),       // Method to count requestProducts records
    },
    query // Pass the query parameters to the query builder
  );

  // Define the relations to include in the query result
  const include = {
    admin: {
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true
          }
        }
      }
    },
    employee: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        engineers: true,
        projectManagers: true
      }
    },
    product: true,
    project: true
  };

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(['description', 'product.equipmentName', 'project.projectName'])
    .filter([], {
      employee: {
        id: userId
      }
    })                          // Apply filters based on the query parameters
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
 * Retrieves a single requestProducts record by its ID.
 * @param requestProductsId - The ID of the requestProducts to retrieve.
 * @returns The requestProducts record, including related data.
 */
async function singleInfo(requestProductsId: string) {
  // Find a single requestProducts record by ID, throwing an error if not found
  const result = await prisma.requestProducts.findUniqueOrThrow({
    where: { id: requestProductsId }, // Filter by requestProducts ID
    include: {
      admin: {
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              role: true
            }
          }
        }
      },
      employee: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          engineers: true,
          projectManagers: true
        }
      },
      product: true,
      project: true
    }
  });

  // Return the found requestProducts record
  return result;
}

/**
 * Updates an existing requestProduct record status with new data.
 * @param adminId - The ID of the admin who update data.
 * @param requestProductId - The ID of the requestProduct to update.
 * @param payload - The partial requestProduct data to update.
 * @returns The updated requestProduct record.
 */
async function declineOrAccept(adminId: string, requestProductId: string, payload: TRequestProductsUpdate) {
  if (payload.status === 'REJECTED' && payload.declineReason?.length === 0) throw new Error('Need decline reason...');
  if (payload.status === 'APPROVED' && payload.declineReason) throw new Error('No need decline reason...');

  const result = await prisma.requestProducts.update({
    where: {
      id: requestProductId,
      status: 'PENDING'
    },
    data: {
      actionByAdminId: adminId,
      status: payload.status,
      declineReason: payload.declineReason
    }
  });

  if (result.status === 'APPROVED') {
    await ProjectService.addProduct(result.projectId, result.productId)
  }

  return result;
}

// Export the RequestProductsService object containing all the service methods
export const RequestProductsService = {
  create,
  allInfo,
  allInfoOfEmployee,
  singleInfo,
  declineOrAccept
};
