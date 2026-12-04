
import { PrismaClient } from "@/generated/prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
    const email = "admin@tapakila.com";
    const password = "admin123";

    const hashedPassword = await bcrypt.hash(password, 12);

    await prisma.admin.upsert({
        where: {
            admin_mail: email,
        },
        update: {
            admin_password: hashedPassword,
        },
        create: {
            admin_id: "ADM-TEST",
            admin_name: "Super Admin",
            admin_mail: email,
            admin_password: hashedPassword,
            admin_role: "SUPER_ADMIN",
        },
    });

    console.log("✅ Admin prêt avec succès !");
    console.log(`📧 Email : ${email}`);
    console.log(`🔑 Mot de passe : ${password}`);
}

main()
    .catch((error: unknown) => {
        console.error("Erreur lors de la création de l'admin :", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });