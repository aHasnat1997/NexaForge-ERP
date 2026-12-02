import prisma from "../../db";
import PrismaQueryBuilder from "../../builder/PrismaQueryBuilder";
import { TPaymentsCreate, TPaymentsUpdate } from "../../types/payments.type";

/**
 * Creates a new payment in the database.
 * @param userId - The ID of the employee who create data.
 * @param payload - The payment data to be created.
 * @returns The created payment record.
 */
async function create(userId: string, payload: TPaymentsCreate) {
  // Create a new payments record in the database
  const result = await prisma.payments.create({
    data: {
      requestEmployeeId: userId,
      ...payload
    } // Pass the constructed payments information
  });

  // Return the created payments record
  return result;
}

/**
 * Retrieves all payments records based on dynamic query parameters.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfo(query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.payments.findMany(args), // Method to find many payments records
      count: (args) => prisma.payments.count(args),       // Method to count payments records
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
 * Retrieves all payments records for employee based on dynamic query parameters and userId.
 * @param query - The query parameters for filtering, sorting, and pagination.
 * @returns An object containing the result set and metadata.
 */
async function allInfoOfEmployee(userId: string, query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.payments.findMany(args), // Method to find many payments records
      count: (args) => prisma.payments.count(args),       // Method to count payments records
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
 * Retrieves a single payments record by its ID.
 * @param paymentsId - The ID of the payments to retrieve.
 * @returns The payments record, including related data.
 */
async function singleInfo(paymentsId: string) {
  // Find a single payments record by ID, throwing an error if not found
  const result = await prisma.payments.findUniqueOrThrow({
    where: { id: paymentsId }, // Filter by payments ID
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

  // Return the found payments record
  return result;
}

/**
 * Updates an existing payment record status with new data.
 * @param adminId - The ID of the admin who update data.
 * @param paymentId - The ID of the payment to update.
 * @param payload - The partial payment data to update.
 * @returns The updated payment record.
 */
async function declineOrAccept(adminId: string, paymentId: string, payload: TPaymentsUpdate) {
  if (payload.status === 'REJECTED' && payload.declineReason?.length === 0) throw new Error('Need decline reason...');
  if (payload.status === 'APPROVED' && payload.declineReason) throw new Error('No need decline reason...');

  const result = await prisma.payments.update({
    where: {
      id: paymentId,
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

// Export the PaymentsService object containing all the service methods
export const PaymentsService = {
  create,
  allInfo,
  allInfoOfEmployee,
  singleInfo,
  declineOrAccept
};
