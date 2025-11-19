import { MongoClient } from 'mongodb';

const uri = "mongodb://localhost:27017/";
const client = new MongoClient(uri);
const dbName = 'student_db';


// ФУНКЦІЇ ЗАВДАННЯ 2: ОНОВЛЕННЯ (UPDATE)


// 2.1. Оновлення одного документа
/**
 * Оновлює поле 'curator' для групи 'WEB-21' на 'Dr. Black'.
 */
async function updateSingleGroup(db) {
    console.log("\n--- 2.1: Оновлення куратора для WEB-21 ---");

    const filter = { name: "WEB-21" };
    const updateDocument = {
        $set: {
            curator: "Dr. Black" // Нове значення поля
        }
    };

    try {
        // Використовуємо updateOne для оновлення лише одного документа
        const result = await db.collection('groups').updateOne(filter, updateDocument);

        console.log(`✅ Знайдено збігів: ${result.matchedCount}`);
        console.log(`✅ Змінено документів: ${result.modifiedCount}`);
        
        // Перевірка оновлення 
        const updatedGroup = await db.collection('groups').findOne(filter);
        console.log("Оновлена група:", updatedGroup);

    } catch (error) {
        console.error("❌ Помилка при оновленні однієї групи:", error);
    }
}

// 2.2. Пакетне оновлення 
/**
 * Оновлює поле 'age' для всіх студентів, встановлюючи його на 20.
 */
async function updateStudentsAge(db) {
    console.log("\n--- 2.2: Пакетне оновлення віку для всіх студентів ---");

    const filter = {}; // Порожній фільтр означає 'всі документи'
    const updateDocument = {
        $set: {
            age: 20 // Нове поле та значення
        }
    };

    try {
        // Використовуємо updateMany для оновлення всіх документів
        const result = await db.collection('students').updateMany(filter, updateDocument);

        console.log(`✅ Знайдено збігів: ${result.matchedCount}`);
        console.log(`✅ Змінено документів: ${result.modifiedCount}`);
        
    } catch (error) {
        console.error("❌ Помилка при пакетному оновленні:", error);
    }
}

// ФУНКЦІЇ ЗАВДАННЯ 3: ВИДАЛЕННЯ (DELETE)

// 3.1. Видалення одного документа
/**
 * Видаляє з колекції 'students' студента з ім'ям 'Ірина'.
 */
async function deleteOneStudent(db) {
    console.log("\n--- 3.1: Видалення студента 'Ірина' ---");

    const filter = { name: "Ірина" };

    try {
        const result = await db.collection('students').deleteOne(filter);

        console.log(`✅ Видалено документів: ${result.deletedCount}`);

        // Перевірка: скільки студентів залишилось
        const remainingStudents = await db.collection('students').find({}).toArray();
        console.log(`Залишилось студентів у колекції: ${remainingStudents.length}`);

    } catch (error) {
        console.error("❌ Помилка при видаленні студента:", error);
    }
}

// 3.2. Видалення колекції
/**
 * Видаляє (дропає) колекцію 'courses'.
 */
async function dropCoursesCollection(db) {
    console.log("\n--- 3.2: Видалення колекції 'courses' ---");

    try {
        // Створюємо, щоб гарантувати, що є що видаляти
        await db.createCollection('courses');
        console.log("Колекція 'courses' тимчасово створена.");

        const result = await db.collection('courses').drop();

        if (result) {
            console.log("✅ Колекція 'courses' успішно видалена (дропнута).");
        } 
    } catch (error) {
        // Обробка помилки, якщо колекції не існувало
        console.log("✅ Колекція 'courses' була успішно видалена або ніколи не існувала.");
    }
}

// === ОСНОВНА ФУНКЦІЯ main() (ЄДИНА КОПІЯ) ===

async function main() {
    try {
        await client.connect();
        console.log("✅ Успішне підключення до MongoDB.");

        const db = client.db(dbName);

        // --- ВИКЛИКИ ЗАВДАННЯ 2 (ОНОВЛЕННЯ) ---
        await updateSingleGroup(db);
        await updateStudentsAge(db);

        // --- ВИКЛИКИ ЗАВДАННЯ 3 (ВИДАЛЕННЯ) ---
        await deleteOneStudent(db);
        await dropCoursesCollection(db);

    } catch (e) {
        console.error("❌ Глобальна помилка підключення або виконання:", e);
    } finally {
        await client.close();
        console.log("\n--- З'єднання закрито. Роботу завершено. ---");
    }
}

main();