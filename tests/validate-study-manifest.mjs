#!/usr/bin/env node
/**
 * Validates data/study-chapters.json to prevent broken lesson IDs,
 * duplicate entries, missing PDF references, or dangling remediation links.
 * Can be run standalone (`node tests/validate-study-manifest.mjs`) or imported
 * into `tests/validate.mjs`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function validateStudyManifest(repoRoot = process.cwd()) {
  const manifestPath = path.join(repoRoot, 'data', 'study-chapters.json');
  const errors = [];

  if (!fs.existsSync(manifestPath)) {
    return [`Missing manifest file: ${manifestPath}`];
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch (err) {
    return [`Invalid JSON in ${manifestPath}: ${err.message}`];
  }

  if (!Array.isArray(data.chapters) || data.chapters.length === 0) {
    return ['study-chapters.json must contain a non-empty chapters array'];
  }

  const chapterIds = new Set();
  for (const ch of data.chapters) {
    if (!ch.id || typeof ch.id !== 'string') {
      errors.push('Chapter missing string id');
      continue;
    }
    if (chapterIds.has(ch.id)) errors.push(`Duplicate chapter id: ${ch.id}`);
    chapterIds.add(ch.id);

    if (!ch.mediaBase || !ch.mediaBase.startsWith('/api/media/study/')) {
      errors.push(`[${ch.id}] mediaBase must start with /api/media/study/`);
    }

    const fileIds = new Set();
    let hasFreeStudentFile = false;
    let hasFreeParentFile = false;
    for (const f of ch.files || []) {
      if (!f.id || !f.filename || !f.label) {
        errors.push(`[${ch.id}] file entry missing id, filename, or label`);
        continue;
      }
      if (fileIds.has(f.id)) errors.push(`[${ch.id}] duplicate file id: ${f.id}`);
      fileIds.add(f.id);
      if (!f.filename.endsWith('.pdf')) {
        errors.push(`[${ch.id}] file ${f.id} must be a .pdf`);
      }
      if (f.free && f.audience === 'student') hasFreeStudentFile = true;
      if (f.free && f.audience === 'parent') hasFreeParentFile = true;
    }
    if (!hasFreeStudentFile || !hasFreeParentFile) {
      errors.push(`[${ch.id}] must provide separate free student and parent PDF files`);
    }

    const lessonIds = new Set();
    const allLessons = [];
    for (const stage of ch.stages || []) {
      if (!stage.id || !stage.title) {
        errors.push(`[${ch.id}] stage missing id or title`);
      }
      for (const lesson of stage.lessons || []) {
        if (!/^\d{2}[a-z]?$/.test(lesson.id || '')) {
          errors.push(`[${ch.id}] invalid lesson id format: ${lesson.id}`);
        }
        if (lessonIds.has(lesson.id)) {
          errors.push(`[${ch.id}] duplicate lesson id: ${lesson.id}`);
        }
        lessonIds.add(lesson.id);
        if (!lesson.title || !lesson.pdfRef) {
          errors.push(`[${ch.id}] lesson ${lesson.id} missing title or pdfRef`);
        }
        allLessons.push(lesson);
      }
    }

    for (const lesson of allLessons) {
      for (const target of lesson.remediationTargets || []) {
        if (!lessonIds.has(target)) {
          errors.push(`[${ch.id}] lesson ${lesson.id} has dangling remediation target: ${target}`);
        }
      }
    }
  }

  if (data.defaultChapterId && !chapterIds.has(data.defaultChapterId)) {
    errors.push(`defaultChapterId "${data.defaultChapterId}" not found in chapters`);
  }

  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const errs = validateStudyManifest();
  if (errs.length > 0) {
    console.error('Study manifest validation FAILED:\n- ' + errs.join('\n- '));
    process.exit(1);
  }
  console.log('Study manifest validation PASSED.');
}
