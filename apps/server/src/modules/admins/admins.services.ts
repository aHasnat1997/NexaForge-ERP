import prisma from "../../db";
import { TAdminScheduleCreate, TAdminUpdate } from "../../types/admins.type";
import PrismaQueryBuilder from "../../builder/PrismaQueryBuilder";

/**
 * Retrieves a list of employees data based on the provided query parameters.
 * @param query - An object containing query parameters to filter, sort, and paginate the results.
 * @returns - A promise that resolves to an object containing the result set and metadata.
 */
async function allEmployeesData(query: Record<string, unknown>) {
  // Extract custom employee filter params so PrismaQueryBuilder.filter doesn't treat them as Users columns
  const { role, department, employeeType, ...restQuery } = query;

  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.users.findMany(args), // Method to find many user records
      count: (args) => prisma.users.count(args), // Method to count user records
    },
    restQuery // Pass the sanitized query parameters to the query builder
  );

  // Define searchable fields for full-text search on Users model
  const searchTerm = ["firstName", "lastName", "email"];

  // Define the relations to include in the query result
  const include = {
    admins: true,
    engineers: true,
    projectManagers: true,
  };

  // Define specific roles to include
  const allowedRoles = ["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER", "ENGINEER"];

  const additionalFilters: Record<string, unknown> = {
    isDeleted: false,
    role:
      typeof role === "string" && allowedRoles.includes(role)
        ? { equals: role }
        : { in: allowedRoles },
  };

  const profileFilter: Record<string, unknown> = {};
  if (typeof department === "string" && department.trim()) {
    profileFilter.department = { equals: department.trim() };
  }
  if (typeof employeeType === "string" && employeeType.trim()) {
    profileFilter.employeeType = { equals: employeeType.trim() };
  }
  if (Object.keys(profileFilter).length > 0) {
    additionalFilters.OR = [
      { admins: profileFilter },
      { projectManagers: profileFilter },
      { engineers: profileFilter },
    ];
  }

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(searchTerm) // Apply full-text search based on the specified search terms
    .filter([], additionalFilters)
    .sort() // Apply sorting based on the query parameters
    .paginate() // Apply pagination based on the query parameters
    .includeRelations(include) // Include specified relations in the result
    .findMany(); // Execute the query to retrieve the data

  // Retrieve metadata about the query such as total count
  const meta = await queryBuilder.metaData();

  const finalResult = result.map((data) => {
    const { password, admins, engineers, projectManagers, ...rest } = data;
    let restData = {};

    if (engineers === null && projectManagers === null) {
      restData = { ...admins };
    } else if (admins === null && projectManagers === null) {
      restData = { ...engineers };
    } else if (admins === null && engineers === null) {
      restData = { ...projectManagers };
    }
    return {
      ...rest,
      employeeInfo: {
        ...restData,
      },
    };
  });

  // Return the result set and metadata
  return { finalResult, meta };
}

/**
 * Retrieves single employee data based on the user's ID.
 * @param id - The ID of the employee to retrieve data for.
 * @returns - A promise that resolves to the admin data.
 */
async function singleEmployeeData(id: string) {
  // Query the database to find the first user record with the specified ID
  const result = await prisma.users.findFirstOrThrow({
    // Specify the condition to find the admin by ID
    where: {
      id,
      role: {
        in: ["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER", "ENGINEER"],
      },
    },
    // Include related user data and related info
    select: {
      id: true,
      firstName: true,
      lastName: true,
      profileImage: true,
      email: true,
      isActive: true,
      isDeleted: true,
      role: true,
      createdAt: true,
      updatedAt: true,
      admins: {
        include: {
          createProjects: {
            select: {
              id: true,
              projectName: true,
              startDate: true,
              estimatedEndDate: true,
              status: true,
            },
          },
        },
      },
      clients: true,
      engineers: {
        include: {
          assignProjects: {
            select: {
              projects: {
                select: {
                  id: true,
                  projectName: true,
                  startDate: true,
                  estimatedEndDate: true,
                  status: true,
                },
              },
            },
          },
        },
      },
      projectManagers: {
        include: {
          assignProjects: {
            select: {
              id: true,
              projectName: true,
              startDate: true,
              estimatedEndDate: true,
              status: true,
            },
          },
        },
      },
      projectGallery: true,
    },
  });

  const { admins, projectManagers, engineers, ...rest } = result;
  let restData = {};

  if (engineers === null && projectManagers === null) {
    restData = { ...admins };
  } else if (admins === null && projectManagers === null) {
    if (engineers) {
      const { assignProjects, ...rest } = engineers;
      const data = {
        ...rest,
        assignProjects: assignProjects.map((element: any) => ({
          ...element.projects,
        })),
      };
      restData = { ...data };
    }
  } else if (admins === null && engineers === null) {
    restData = { ...projectManagers };
  }

  return {
    ...rest,
    employeeInfo: {
      ...restData,
    },
  };
}

/**
 * Retrieves a list of admin data based on the provided query parameters.
 * @param query - An object containing query parameters to filter, sort, and paginate the results.
 * @returns - A promise that resolves to an object containing the result set and metadata.
 */
async function allData(query: Record<string, unknown>) {
  // Create a new PrismaQueryBuilder instance to handle dynamic queries
  const queryBuilder = new PrismaQueryBuilder(
    {
      findMany: (args) => prisma.admins.findMany(args), // Method to find many admin records
      count: (args) => prisma.admins.count(args), // Method to count admin records
    },
    query // Pass the query parameters to the query builder
  );

  // Define searchable fields for full-text search
  const searchTerm = ["user.firstName", "user.lastName", "mobile", "userName"];

  // Define the relations to include in the query result
  const include = {
    user: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        profileImage: true,
        role: true,
        isActive: true,
        isDeleted: true,
      },
    },
    products: true,
    createProjects: true,
  };

  // Build and execute the query dynamically using the query builder methods
  const result = await queryBuilder
    .search(searchTerm) // Apply full-text search based on the specified search terms
    .filter() // Apply filters based on the query parameters
    .sort() // Apply sorting based on the query parameters
    .paginate() // Apply pagination based on the query parameters
    .includeRelations(include) // Include specified relations in the result
    .findMany(); // Execute the query to retrieve the data

  // Retrieve metadata about the query such as total count
  const meta = await queryBuilder.metaData();

  // Return the result set and metadata
  return { result, meta };
}

/**
 * Retrieves single admin data based on the admin's ID.
 * @param id - The ID of the admin to retrieve data for.
 * @returns - A promise that resolves to the admin data.
 */
async function singleData(id: string) {
  // Query the database to find the first admin record with the specified ID
  const result = await prisma.admins.findFirstOrThrow({
    // Specify the condition to find the admin by ID
    where: { id },
    // Include related user data and related projects and products
    include: {
      user: {
        // Select specific fields from the related user record
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          profileImage: true,
          role: true,
          isActive: true,
          isDeleted: true,
        },
      },
      products: true,
      createProjects: true,
    },
  });

  // Return the retrieved admin data
  return result;
}

/**
 * Updates admin data including associated user information.
 * @param id - The ID of the user to update.
 * @param payload - The data to update the user and admin records with.
 * @returns - A promise that resolves to the updated admin data.
 */
async function updateData(id: string, payload: TAdminUpdate) {
  // Destructure the payload to separate user data from admin data
  const { user, ...adminData } = payload;
  const { profileImage, ...restUserData } = user;
  const { documents, ...restAdminData } = adminData;

  // Start a database transaction to update the user and admin records
  const result = await prisma.$transaction(async (tx) => {
    // Update the user record with the specified ID, ensuring the user is active and not deleted
    const userUpdate = await tx.users.update({
      // Specify the condition to find the user by ID and ensure they are active and not deleted
      where: {
        id: id,
        isActive: true,
        isDeleted: false,
      },
      // Specify the data to update the user with
      data: restUserData,
      // Select specific fields from the updated user record
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        profileImage: true,
        isActive: true,
        isDeleted: true,
      },
    });

    // Update the admin record associated with the updated user's ID
    const admin = await tx.admins.update({
      // Specify the condition to find the admin by the user's ID
      where: {
        userId: userUpdate.id,
      },
      // Specify the data to update the admin with
      data: adminData,
    });

    // Return the updated user data along with the updated admin data
    return {
      ...userUpdate,
      otherInfo: admin,
    };
  });

  // Return the result of the transaction, which includes updated user and admin data
  return result;
}

/**
 * Create admin schedule  data in DB.
 * @param id - The ID of the admin id.
 * @param payload - The data to create admin schedule records.
 * @returns - A promise that resolves to the updated admin data.
 */
async function createSchedule(id: string, payload: TAdminScheduleCreate) {
  const result = await prisma.adminSchedule.create({
    data: {
      adminId: id,
      ...payload,
    },
  });

  return result;
}

// Export the service functions to be used in other parts of the application
export const AdminService = {
  allEmployeesData,
  singleEmployeeData,
  allData,
  singleData,
  updateData,
  createSchedule,
};
