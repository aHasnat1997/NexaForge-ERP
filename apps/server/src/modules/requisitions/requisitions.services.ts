import prisma from "../../db";
import PrismaQueryBuilder from "../../builder/PrismaQueryBuilder";
import { TRequisitionsCreate, TRequisitionsUpdate } from "../../types/requisitions.type";

/**
 * Creates a new requisition in the database.
 * @param userId - The ID of the employee who create data.
 * @param payload - The requisition data to be created.
 * @returns The created requisition record.
 */
async function create(userId: string, payload: TRequisitionsCreate) {
  // Create a new requisitions record in the database
  const result = await prisma.requisitions.create({
    data: {
      requestEmployeeId: userId,
      ...payload
    } // Pass the constructed requisitions information
  });

  // Return the created requisitions record
  return result;
}

/**
 * Retrieves all requisitions records based on dynamic query parameters.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfo(query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.requisitions.findMany(args), // Method to find many requisitions records
      count: (args) => prisma.requisitions.count(args),       // Method to count requisitions records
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
    project: true
  };

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(['title', 'description', 'project.projectName', 'employee.firstName', 'employee.lastName'])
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
 * Retrieves all requisitions records for employee based on dynamic query parameters and userId.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfoOfEmployee(userId: string, query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.requisitions.findMany(args), // Method to find many requisitions records
      count: (args) => prisma.requisitions.count(args),       // Method to count requisitions records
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
    project: true
  };

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(['title', 'description', 'project.projectName'])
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
 * Retrieves a single requisitions record by its ID.
 * @param requisitionsId - The ID of the requisitions to retrieve.
 * @returns The requisitions record, including related data.
 */
async function singleInfo(requisitionsId: string) {
  // Find a single requisitions record by ID, throwing an error if not found
  const result = await prisma.requisitions.findUniqueOrThrow({
    where: { id: requisitionsId }, // Filter by requisitions ID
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
      project: true
    }
  });

  // Return the found requisitions record
  return result;
}

/**
 * Updates an existing requisition record status with new data.
 * @param adminId - The ID of the admin who update data.
 * @param requisitionId - The ID of the requisition to update.
 * @param payload - The partial requisition data to update.
 * @returns The updated requisition record.
 */
async function declineOrAccept(adminId: string, requisitionId: string, payload: TRequisitionsUpdate) {
  if (payload.status === 'REJECTED' && payload.declineReason?.length === 0) throw new Error('Need decline reason...');
  if (payload.status === 'APPROVED' && payload.declineReason?.length === 1) throw new Error('No need decline reason...');

  const result = await prisma.requisitions.update({
    where: {
      id: requisitionId,
      status: 'PENDING'
    },
    data: {
      actionByAdminId: adminId,
      status: payload.status,
      declineReason: payload.declineReason
    }
  });

  return result;
}

// Export the RequisitionsService object containing all the service methods
export const RequisitionsService = {
  create,
  allInfo,
  allInfoOfEmployee,
  singleInfo,
  declineOrAccept
};
