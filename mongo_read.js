import { MongoClient } from 'mongodb';

// Рядок підключення до вашого локального сервера MongoDB
const uri = "mongodb://localhost:27017/";
const client = new MongoClient(uri);

const dbName = 'student_db';

/**
 * 1. Витягує усі документи з колекції 'students'.
 * @param {import('mongodb').Db} db Об'єкт бази даних.
 */
async function findAllStudents(db) {
    console.log("--- 1. Читання всіх студентів (findAllStudents) ---");
    
    try {
        // Використовуємо метод find({}) без фільтрів, щоб отримати всі документи
        // .toArray() перетворює курсор на масив JavaScript
        const students = await db.collection('students').find({}).toArray();
        
        console.log(`✅ Знайдено ${students.length} студентів.`);
        console.log(students);
        
        return students;
    } catch (error) {
        console.error("❌ Помилка при читанні всіх студентів:", error);
    }
}

/**
 * Основна функція для підключення та виконання завдань.
 */
async function main() {
    try {
        await client.connect();
        console.log("✅ Успішне підключення до MongoDB.");
        
        const db = client.db(dbName);

        // Виконання завдання 1.1
        await findAllStudents(db);

    } catch (e) {
        console.error("❌ Глобальна помилка підключення або виконання:", e);
    } finally {
        // Завжди закриваємо з'єднання після завершення роботи
        await client.close();
        console.log("--- З'єднання закрито. Роботу завершено. ---");
    }
}

// Запуск основної функції
main();