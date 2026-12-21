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

export interface InstructorIsoCertificate {
  issuer?: string;
  issuedAt?: string;
  code: string;
  name: string;
}

export interface InstructorDetail {
  careers: string[];
  education: string[];
  careerList?: InstructorCareerEntry[];
  educationList?: InstructorEducationEntry[];
  publications?: InstructorPublication[];
  certificates?: InstructorCertificate[];
  isoCertificates?: InstructorIsoCertificate[];
}

export interface Instructor {
  slug: string;
  name: string;
  role: string;
  modalRole?: string;
  fields: string[];
  intro?: string;
  photo?: string;
  photoTop?: number;
  photoHeight?: number;
  image?: string;
  detailImage?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  imageTransform?: string;
  imageTransformOrigin?: string;
  detailImagePosition?: string;
  cardPhotoClass?: string;
  detailPhotoClass?: string;
  careers?: string[];
  details?: InstructorDetail;
  pendingNote?: string;
}