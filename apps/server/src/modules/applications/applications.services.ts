import prisma from "../../db";
import PrismaQueryBuilder from "../../builder/PrismaQueryBuilder";
import { TApplicationsCreate, TApplicationsUpdate } from "../../types/applications.type";

/**
 * Creates a new application in the database.
 * @param userId - The ID of the employee who create data.
 * @param payload - The application data to be created.
 * @returns The created application record.
 */
async function create(userId: string, payload: TApplicationsCreate) {
  // Create a new applications record in the database
  const result = await prisma.applications.create({
    data: {
      applicationEmployeeId: userId,
      ...payload
    }
  });

  // Return the created applications record
  return result;
}

/**
 * Retrieves all applications records based on dynamic query parameters.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfo(query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.applications.findMany(args), // Method to find many applications records
      count: (args) => prisma.applications.count(args),       // Method to count applications records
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
    }
  };

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(['subject', 'description', 'employee.firstName', 'employee.lastName'])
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
 * Retrieves all applications records for employee based on dynamic query parameters and userId.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfoOfEmployee(userId: string, query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.applications.findMany(args), // Method to find many applications records
      count: (args) => prisma.applications.count(args),       // Method to count applications records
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
    }
  };

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(['subject', 'description'])
    .filter([], {
      employee: {
        id: userId
      }
    })                   // Apply filters based on the query parameters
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
 * Retrieves a single applications record by its ID.
 * @param applicationsId - The ID of the applications to retrieve.
 * @returns The applications record, including related data.
 */
async function singleInfo(applicationsId: string) {
  // Find a single applications record by ID, throwing an error if not found
  const result = await prisma.applications.findUniqueOrThrow({
    where: { id: applicationsId }, // Filter by applications ID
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
      }
    }
  });

  // Return the found applications record
  return result;
}

/**
 * Updates an existing application record status with new data.
 * @param adminId - The ID of the admin who update data.
 * @param applicationId - The ID of the application to update.
 * @param payload - The partial application data to update.
 * @returns The updated application record.
 */
async function declineOrAccept(adminId: string, applicationId: string, payload: TApplicationsUpdate) {
  if (payload.status === 'REJECTED' && payload.declineReason?.length === 0) throw new Error('Need decline reason...');
  if (payload.status === 'APPROVED' && payload.declineReason) throw new Error('No need decline reason...');

  const result = await prisma.applications.update({
    where: {
      id: applicationId,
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

// Export the ApplicationsService object containing all the service methods
export const ApplicationsService = {
  create,
  allInfo,
  allInfoOfEmployee,
  singleInfo,
  declineOrAccept
};
