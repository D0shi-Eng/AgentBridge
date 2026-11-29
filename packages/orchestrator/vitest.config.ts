/**
 * إعدادات Vitest لحزمة orchestrator مع بوابة تغطية ≥ 80% مفروضة (القاعدة 13).
 */
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.spec.ts"],
    testTimeout: 30000,
    // ملفات الاختبار بالتتابع: سيناريو التنظيف (9) في sandbox-isolation يفحص
    // غياب أي حاوية ab-sandbox- على المضيف، وengine-live يقلع حاوية probe حقيقية؛
    // التوازي بين الملفات يجعل الفحص يرى حاوية زميل قيد التشغيل فيفشل عشوائياً.
    fileParallelism: false,
    coverage: {
      reporter: ["text"],
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.spec.ts", "src/index.ts"],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
