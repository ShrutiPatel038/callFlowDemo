import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting dummy data seed...\n");

  // ─── 1. BRANDS ────────────────────────────────────────────────────────────
  const [brandSamsung, brandLG] = await Promise.all([
    prisma.brand.create({ data: { name: "Samsung" } }),
    prisma.brand.create({ data: { name: "Lg" } }),
  ]);
  console.log("✅ Brands created:", brandSamsung.name, brandLG.name);

  // ─── 2. LOCATIONS ─────────────────────────────────────────────────────────
  const [locWarehouse, locShowroom] = await Promise.all([
    prisma.location.create({ data: { name: "Main Warehouse" } }),
    prisma.location.create({ data: { name: "City Showroom" } }),
  ]);
  console.log("✅ Locations created:", locWarehouse.name, locShowroom.name);

  // ─── 3. CITIES & AREAS ────────────────────────────────────────────────────
  const [cityAhmedabad, citySurat] = await Promise.all([
    prisma.city.create({ data: { name: "Ahmedabad" } }),
    prisma.city.create({ data: { name: "Surat" } }),
  ]);

  await Promise.all([
    prisma.area.create({ data: { name: "Navrangpura", cityId: cityAhmedabad.id } }),
    prisma.area.create({ data: { name: "Bopal", cityId: cityAhmedabad.id } }),
    prisma.area.create({ data: { name: "Adajan", cityId: citySurat.id } }),
    prisma.area.create({ data: { name: "Vesu", cityId: citySurat.id } }),
  ]);
  console.log("✅ Cities & Areas created");

  // ─── 4. CATEGORIES (for Calls) ────────────────────────────────────────────
  await Promise.all([
    prisma.category.create({ data: { name: "AC" } }),
    prisma.category.create({ data: { name: "Washing Machine" } }),
    prisma.category.create({ data: { name: "Refrigerator" } }),
  ]);
  console.log("✅ Call Categories created");

  // ─── 5. SERVICE CATEGORIES (for Carry-In) ─────────────────────────────────
  await Promise.all([
    prisma.serviceCategory.create({ data: { name: "TV Repair" } }),
    prisma.serviceCategory.create({ data: { name: "Microwave Repair" } }),
  ]);
  console.log("✅ Service Categories created");

  // ─── 6. USERS ─────────────────────────────────────────────────────────────
  const pass = await bcrypt.hash("password123", 10);
  const secret = await bcrypt.hash("secret123", 10);

  const [userHost, userAdmin, userEngineer, userSalesExec, userAccountant, userCompanyBased] =
    await Promise.all([
      prisma.user.create({
        data: {
          username: "host_user",
          password: pass,
          email: "host@example.com",
          phone: "9000000001",
          role: "HOST",
          secretPassword: secret,
        },
      }),
      prisma.user.create({
        data: {
          username: "admin_user",
          password: pass,
          email: "admin@example.com",
          phone: "9000000002",
          role: "ADMIN",
          secretPassword: secret,
        },
      }),
      prisma.user.create({
        data: {
          username: "engineer_user",
          password: pass,
          email: "engineer@example.com",
          phone: "9000000003",
          role: "ENGINEER",
          secretPassword: secret,
        },
      }),
      prisma.user.create({
        data: {
          username: "sales_exec",
          password: pass,
          email: "salesexec@example.com",
          phone: "9000000004",
          role: "SALES_EXECUTIVE",
          secretPassword: secret,
        },
      }),
      prisma.user.create({
        data: {
          username: "accountant_user",
          password: pass,
          email: "accountant@example.com",
          phone: "9000000005",
          role: "ACCOUNTANT",
          secretPassword: secret,
        },
      }),
      prisma.user.create({
        data: {
          username: "samsung_access",
          password: pass,
          email: "samsung@example.com",
          phone: "9000000006",
          role: "COMPANY_BASED_ACCESS",
          secretPassword: secret,
          brandName: "Samsung",
        },
      }),
    ]);
  console.log("✅ Users created (6 roles)");

  // ─── 7. CUSTOMERS ─────────────────────────────────────────────────────────
  const [cust1, cust2, cust3] = await Promise.all([
    prisma.customer.create({
      data: {
        name: "Ramesh Patel",
        phone: "9100000001",
        email: "ramesh@example.com",
        address: "12, Navrangpura, Ahmedabad",
        outsideCalls: 0,
        carryInServices: 0,
        totalInteractions: 0,
      },
    }),
    prisma.customer.create({
      data: {
        name: "Sunita Shah",
        phone: "9100000002",
        email: "sunita@example.com",
        address: "45, Bopal, Ahmedabad",
        outsideCalls: 0,
        carryInServices: 0,
        totalInteractions: 0,
      },
    }),
    prisma.customer.create({
      data: {
        name: "Kiran Mehta",
        phone: "9100000003",
        email: "kiran@example.com",
        address: "78, Adajan, Surat",
        outsideCalls: 0,
        carryInServices: 0,
        totalInteractions: 0,
      },
    }),
  ]);
  console.log("✅ Customers created (3)");

  // ─── 8. CALLS ─────────────────────────────────────────────────────────────
  // Call 1: PENDING — just created, no assignment
  const call1 = await prisma.call.create({
    data: {
      customerName: cust1.name,
      phone: cust1.phone,
      email: cust1.email,
      address: cust1.address,
      problem: "AC not cooling properly",
      category: "AC",
      status: "PENDING",
      createdBy: userAdmin.username,
      customerId: cust1.id,
      callCount: 1,
    },
  });

  // Call 2: VISITED — assigned to engineer, engineer visited and left remark
  const call2 = await prisma.call.create({
    data: {
      customerName: cust2.name,
      phone: cust2.phone,
      email: cust2.email,
      address: cust2.address,
      problem: "Washing machine drum not spinning",
      category: "Washing Machine",
      status: "VISITED",
      createdBy: userAdmin.username,
      assignedTo: userEngineer.username,
      assignedBy: userAdmin.username,
      assignedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      engineerRemark: "Will check belt and motor",
      visitedBy: userEngineer.username,
      visitedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      visitedRemark: `${userEngineer.username} (12 Jan, 10:30 am): Belt broken, ordered spare part`,
      customerId: cust2.id,
      callCount: 2,
      lastCalledAt: new Date(Date.now() - 30 * 60 * 1000),
    },
  });

  // Call 3: COMPLETED with DC required
  const call3 = await prisma.call.create({
    data: {
      customerName: cust3.name,
      phone: cust3.phone,
      email: cust3.email,
      address: cust3.address,
      problem: "Refrigerator not freezing",
      category: "Refrigerator",
      status: "COMPLETED",
      createdBy: userAdmin.username,
      assignedTo: userEngineer.username,
      assignedBy: userAdmin.username,
      assignedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      completedBy: userEngineer.username,
      completedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      remark: "Gas refilled and compressor checked",
      engineerRemark: "Compressor was low on gas",
      dcRequired: true,
      dcStatus: "PENDING",
      dcRemark: "DC needed for gas refill job",
      customerId: cust3.id,
      callCount: 1,
    },
  });

  // Update customer interaction counts
  await Promise.all([
    prisma.customer.update({ where: { id: cust1.id }, data: { outsideCalls: 1, totalInteractions: 1, lastCallDate: new Date(), lastActivityDate: new Date() } }),
    prisma.customer.update({ where: { id: cust2.id }, data: { outsideCalls: 2, totalInteractions: 2, lastCallDate: new Date(), lastActivityDate: new Date() } }),
    prisma.customer.update({ where: { id: cust3.id }, data: { outsideCalls: 1, totalInteractions: 1, lastCallDate: new Date(), lastActivityDate: new Date() } }),
  ]);
  console.log("✅ Calls created (PENDING, VISITED, COMPLETED+DC)");

  // ─── 9. CARRY-IN SERVICES ─────────────────────────────────────────────────
  // Service 1: PENDING with check + repairing remarks
  const svc1 = await prisma.carryInService.create({
    data: {
      customerName: cust1.name,
      phone: cust1.phone,
      email: cust1.email,
      address: cust1.address,
      category: "TV Repair",
      serviceDescription: "TV screen flickering and no sound",
      status: "PENDING",
      createdBy: userAdmin.username,
      customerId: cust1.id,
      checkedBy: userEngineer.username,
      checkedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
      checkRemark: `${userEngineer.username} (12 Jan, 09:00 am): Panel issue detected`,
      repairingBy: userEngineer.username,
      repairingAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      repairingRemark: "Ordered replacement panel",
    },
  });

  // Service 2: COMPLETED_NOT_COLLECTED (repaired, waiting for customer pickup)
  const svc2 = await prisma.carryInService.create({
    data: {
      customerName: cust2.name,
      phone: cust2.phone,
      email: cust2.email,
      address: cust2.address,
      category: "Microwave Repair",
      serviceDescription: "Microwave not heating",
      status: "COMPLETED_NOT_COLLECTED",
      createdBy: userAdmin.username,
      customerId: cust2.id,
      checkedBy: userEngineer.username,
      checkedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      checkRemark: `${userEngineer.username} (11 Jan, 02:00 pm): Magnetron faulty`,
      completedBy: userEngineer.username,
      completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      completeRemark: "Magnetron replaced, tested OK",
    },
  });

  // Service 3: COMPLETED_AND_COLLECTED (fully done and delivered)
  const svc3 = await prisma.carryInService.create({
    data: {
      customerName: cust3.name,
      phone: cust3.phone,
      email: cust3.email,
      address: cust3.address,
      category: "TV Repair",
      serviceDescription: "TV remote not working, HDMI port damaged",
      status: "COMPLETED_AND_COLLECTED",
      createdBy: userAdmin.username,
      customerId: cust3.id,
      checkedBy: userEngineer.username,
      checkedAt: new Date(Date.now() - 10 * 60 * 60 * 1000),
      checkRemark: `${userEngineer.username} (10 Jan, 11:00 am): HDMI port damaged`,
      completedBy: userEngineer.username,
      completedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      completeRemark: "HDMI port replaced",
      deliveredBy: userAdmin.username,
      deliveredAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      deliverRemark: "Customer collected, payment received",
    },
  });

  // Update customer carry-in counts
  await Promise.all([
    prisma.customer.update({ where: { id: cust1.id }, data: { carryInServices: { increment: 1 }, totalInteractions: { increment: 1 }, lastServiceDate: new Date(), lastActivityDate: new Date() } }),
    prisma.customer.update({ where: { id: cust2.id }, data: { carryInServices: { increment: 1 }, totalInteractions: { increment: 1 }, lastServiceDate: new Date(), lastActivityDate: new Date() } }),
    prisma.customer.update({ where: { id: cust3.id }, data: { carryInServices: { increment: 1 }, totalInteractions: { increment: 1 }, lastServiceDate: new Date(), lastActivityDate: new Date() } }),
  ]);
  console.log("✅ Carry-In Services created (PENDING+check+repair, COMPLETED_NOT_COLLECTED, COMPLETED_AND_COLLECTED)");

  // ─── 10. SALES ENTRIES ────────────────────────────────────────────────────
  const [entry1, entry2] = await Promise.all([
    prisma.salesEntry.create({
      data: {
        firmName: "Patel Electronics Pvt Ltd",
        gstNo: "24AABCP1234A1Z5",
        contactPerson1Name: "Nikhil Patel",
        contactPerson1Number: "9200000001",
        contactPerson2Name: "Priya Patel",
        contactPerson2Number: "9200000002",
        accountContactName: "Rakesh Shah",
        accountContactNumber: "9200000003",
        address: "Shop 5, Navrangpura Market",
        landmark: "Near HDFC Bank",
        area: "Navrangpura",
        city: "Ahmedabad",
        pincode: "380009",
        email: "patel.electronics@example.com",
        whatsappNumber: "9200000001",
        createdBy: userSalesExec.username,
        createdById: userSalesExec.id,
        reminderDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      },
    }),
    prisma.salesEntry.create({
      data: {
        firmName: "Shah Home Appliances",
        gstNo: "24AACCS5678B1Z3",
        contactPerson1Name: "Deepak Shah",
        contactPerson1Number: "9200000004",
        contactPerson2Name: null,
        contactPerson2Number: null,
        accountContactName: "Meena Shah",
        accountContactNumber: "9200000005",
        address: "Plot 12, Adajan Road",
        landmark: "Opposite City Mall",
        area: "Adajan",
        city: "Surat",
        pincode: "395009",
        email: "shah.appliances@example.com",
        whatsappNumber: "9200000004",
        createdBy: userSalesExec.username,
        createdById: userSalesExec.id,
        delayCount: 1,
        delayedBy: [userSalesExec.username],
        lastActivityDate: new Date(),
      },
    }),
  ]);
  console.log("✅ Sales Entries created (2)");

  // ─── 11. SALES LOGS ───────────────────────────────────────────────────────
  await Promise.all([
    // Visit log with GPS for entry1
    prisma.salesLog.create({
      data: {
        salesEntryId: entry1.id,
        logType: "VISIT",
        remark: "Met Nikhil Patel, discussed Samsung AC range. Interested in bulk order.",
        loggedBy: userSalesExec.username,
        loggedById: userSalesExec.id,
        latitude: 23.0225,
        longitude: 72.5714,
        locationAccuracy: 15.5,
      },
    }),
    // Outgoing call log for entry1
    prisma.salesLog.create({
      data: {
        salesEntryId: entry1.id,
        logType: "CALL",
        callType: "OUTGOING",
        remark: "Called to follow up on AC order. Will confirm by Friday.",
        loggedBy: userSalesExec.username,
        loggedById: userSalesExec.id,
      },
    }),
    // Received call log for entry2
    prisma.salesLog.create({
      data: {
        salesEntryId: entry2.id,
        logType: "CALL",
        callType: "RECEIVED",
        remark: "Deepak Shah called asking about LG washing machine pricing.",
        loggedBy: userSalesExec.username,
        loggedById: userSalesExec.id,
      },
    }),
  ]);
  console.log("✅ Sales Logs created (VISIT+GPS, OUTGOING call, RECEIVED call)");

  // ─── 12. ORDERS ───────────────────────────────────────────────────────────
  // Order 1: PENDING
  const order1 = await prisma.order.create({
    data: {
      salesEntryId: entry1.id,
      orderRemark: "10 units Samsung 1.5 Ton Split AC",
      calledBy: userAccountant.username,
      dispatchFrom: locWarehouse.name,
      brandName: "Samsung",
      status: "PENDING",
      createdBy: userSalesExec.username,
      createdById: userSalesExec.id,
    },
  });

  // Order 2: ON_HOLD
  const order2 = await prisma.order.create({
    data: {
      salesEntryId: entry1.id,
      orderRemark: "5 units LG 8kg Washing Machine",
      calledBy: userAccountant.username,
      dispatchFrom: locShowroom.name,
      brandName: "Lg",
      status: "ON_HOLD",
      createdBy: userSalesExec.username,
      createdById: userSalesExec.id,
    },
  });

  // Order 3: BILLED (ready to complete)
  const order3 = await prisma.order.create({
    data: {
      salesEntryId: entry2.id,
      orderRemark: "3 units Samsung Double Door Refrigerator",
      calledBy: userAccountant.username,
      dispatchFrom: locWarehouse.name,
      brandName: "Samsung",
      status: "BILLED",
      createdBy: userSalesExec.username,
      createdById: userSalesExec.id,
      billingRemark: "Invoice #INV-2024-001 raised",
      billedBy: userAccountant.username,
      billedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
  });
  console.log("✅ Orders created (PENDING, ON_HOLD, BILLED)");

  // ─── 13. ORDER HOLD ───────────────────────────────────────────────────────
  await prisma.orderHold.create({
    data: {
      orderId: order2.id,
      remark: "Customer requested delay — payment pending from their side",
      heldBy: userAccountant.username,
      heldById: userAccountant.id,
    },
  });
  console.log("✅ Order Hold created for ON_HOLD order");

  // ─── 14. NOTIFICATIONS ────────────────────────────────────────────────────
  await Promise.all([
    prisma.notification.create({
      data: {
        userId: userHost.username,
        message: `${cust2.name} (${cust2.phone}) - Repeat call (Washing Machine)`,
        type: "DUPLICATE_CALL",
        callId: call2.id,
        isRead: false,
      },
    }),
    prisma.notification.create({
      data: {
        userId: userHost.username,
        message: `${userAdmin.username} deleted 5 completed calls`,
        type: "BULK_DELETION",
        isRead: true,
      },
    }),
  ]);
  console.log("✅ Notifications created (2 for host_user)");

  // ─── 15. DELETION HISTORY ─────────────────────────────────────────────────
  await prisma.deletionHistory.create({
    data: {
      deletedBy: userHost.id,
      deletedByName: userHost.username,
      callCount: 5,
    },
  });
  console.log("✅ Deletion History created");

  // ─── 16. SERVICE DELETION HISTORY ────────────────────────────────────────
  await prisma.serviceDeletionHistory.create({
    data: {
      deletedBy: userHost.id,
      deletedByName: userHost.username,
      serviceCount: 3,
    },
  });
  console.log("✅ Service Deletion History created");

  // ─── SUMMARY ──────────────────────────────────────────────────────────────
  console.log("\n🎉 Seed complete! Login credentials for all users:");
  console.log("─────────────────────────────────────────────────");
  console.log("Role                 | Username          | Password    | Secret");
  console.log("─────────────────────────────────────────────────────────────────");
  console.log("HOST                 | host_user         | password123 | secret123");
  console.log("ADMIN                | admin_user        | password123 | secret123");
  console.log("ENGINEER             | engineer_user     | password123 | —");
  console.log("SALES_EXECUTIVE      | sales_exec        | password123 | —");
  console.log("ACCOUNTANT           | accountant_user   | password123 | —");
  console.log("COMPANY_BASED_ACCESS | samsung_access    | password123 | — (brand: Samsung)");
  console.log("─────────────────────────────────────────────────────────────────");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
