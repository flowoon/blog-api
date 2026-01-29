import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty({ message: '제목을 입력해주세요.' })
  @MinLength(2, { message: '제목은 최소 2글자 이상이어야 합니다.' })
  @MaxLength(100, { message: '제목은 최대 100글자 이하이어야 합니다.' })
  title: string;

  @IsString()
  @IsNotEmpty({ message: '내용을 입력해주세요.' })
  @MinLength(5, { message: '내용은 최소 5글자 이상이어야 합니다.' })
  content: string;
}
