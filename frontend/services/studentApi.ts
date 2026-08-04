export type StudentStatus = 'active' | 'inactive' | 'graduated' | 'suspended';

export type StudentInput = {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  dateOfBirth: string;
  department: string;
  year: number;
  status: StudentStatus;
};

export type Student = StudentInput & {
  _id: string;
  createdAt?: string;
  updatedAt?: string;
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {})
    },
    cache: 'no-store'
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = typeof data?.message === 'string' ? data.message : Array.isArray(data?.message) ? data.message[0] : 'Unable to complete the request.';
    throw new Error(message);
  }

  return data as T;
}

export function getStudents(search?: string) {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  return request<Student[]>(`/students${query}`);
}

export function getStudent(id: string) {
  return request<Student>(`/students/${id}`);
}

export function createStudent(payload: StudentInput) {
  return request<Student>('/students', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateStudent(id: string, payload: StudentInput) {
  return request<Student>(`/students/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
}

export function deleteStudent(id: string) {
  return request<{ message: string }>(`/students/${id}`, {
    method: 'DELETE'
  });
}
