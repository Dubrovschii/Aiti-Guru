export interface AuthResponseDto {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string;
  refreshToken: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  image: string;
}

export interface AuthSession {
  token: string;
  user: User;
}

export function mapAuthResponseDtoToSession(dto: AuthResponseDto): AuthSession {
  return {
    token: dto.token,
    user: {
      id: dto.id,
      username: dto.username,
      email: dto.email,
      fullName: `${dto.firstName} ${dto.lastName}`,
      image: dto.image,
    },
  };
}

export interface LoginForm {
  username: string;
  password: string;
  rememberMe: boolean;
}
