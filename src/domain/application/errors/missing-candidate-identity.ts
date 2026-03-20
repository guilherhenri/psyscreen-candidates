import { UseCaseError } from '@/core/errors/use-case-error'

export class MissingCandidateIdentityError
  extends Error
  implements UseCaseError
{
  constructor() {
    super('Missing candidate identity')
  }
}
