export interface InstructorCareerEntry {
  title: string;
  period?: string;
  tasks?: string;
}

export interface InstructorEducationEntry {
  title: string;
  period?: string;
}

export interface InstructorPublication {
  date: string;
  lines: string[];
}

export interface InstructorCertificate {
  name: string;
  issuer?: string;
  issuedAt?: string;
}

export interface InstructorDetail {
  careers: string[];
  education: string[];
  careerList?: InstructorCareerEntry[];
  educationList?: InstructorEducationEntry[];
  publications?: InstructorPublication[];
  certificates?: InstructorCertificate[];
}

export interface Instructor {
  slug: string;
  name: string;
  role: string;
  modalRole?: string;
  fields: string[];
  intro?: string;
  photo?: string;
  image?: string;
  detailImage?: string;
  /** 4:3 사진 프레임에서 사진 상단이 떨어지는 위치(%) */
  photoTop?: number;
  /** 4:3 사진 프레임 높이 대비 사진 높이(%) */
  photoHeight?: number;
  careers?: string[];
  details?: InstructorDetail;
  pendingNote?: string;
}