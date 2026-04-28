const ENROLLMENTS_STORAGE_KEY = "learnify_course_enrollments";

function getEnrollmentMap() {
  if (typeof window === "undefined") {
    return {};
  }

  const rawValue = window.localStorage.getItem(ENROLLMENTS_STORAGE_KEY);

  if (!rawValue) {
    return {};
  }

  try {
    return JSON.parse(rawValue);
  } catch {
    window.localStorage.removeItem(ENROLLMENTS_STORAGE_KEY);
    return {};
  }
}

function setEnrollmentMap(map) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(ENROLLMENTS_STORAGE_KEY, JSON.stringify(map));
}

export function getEnrolledCourseSlugs(email) {
  if (!email) {
    return [];
  }

  const enrollments = getEnrollmentMap();
  return enrollments[email] ?? [];
}

export function enrollCourse(email, slug) {
  if (!email || !slug) {
    return [];
  }

  const enrollments = getEnrollmentMap();
  const currentCourses = enrollments[email] ?? [];

  if (!currentCourses.includes(slug)) {
    enrollments[email] = [...currentCourses, slug];
    setEnrollmentMap(enrollments);
  }

  return enrollments[email] ?? currentCourses;
}

export function isCourseEnrolled(email, slug) {
  return getEnrolledCourseSlugs(email).includes(slug);
}
