import { Test } from "@nestjs/testing";
import {
  INestApplication,
  HttpStatus,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import request from "supertest";
import { ACGuard } from "nest-access-control";
import { DefaultAuthGuard } from "../../auth/defaultAuth.guard";
import { ACLModule } from "../../auth/acl.module";
import { AclFilterResponseInterceptor } from "../../interceptors/aclFilterResponse.interceptor";
import { AclValidateRequestInterceptor } from "../../interceptors/aclValidateRequest.interceptor";
import { map } from "rxjs";
import { InvitationConfigController } from "../invitationConfig.controller";
import { InvitationConfigService } from "../invitationConfig.service";

const nonExistingId = "nonExistingId";
const existingId = "existingId";
const CREATE_INPUT = {
  createdAt: new Date(),
  description: "exampleDescription",
  id: "exampleId",
  maxInvitations: 42,
  name: "exampleName",
  requiresApproval: "true",
  validFrom: new Date(),
  validUntil: new Date(),
};
const CREATE_RESULT = {
  createdAt: new Date(),
  description: "exampleDescription",
  id: "exampleId",
  maxInvitations: 42,
  name: "exampleName",
  requiresApproval: "true",
  validFrom: new Date(),
  validUntil: new Date(),
};
const FIND_MANY_RESULT = [
  {
    createdAt: new Date(),
    description: "exampleDescription",
    id: "exampleId",
    maxInvitations: 42,
    name: "exampleName",
    requiresApproval: "true",
    validFrom: new Date(),
    validUntil: new Date(),
  },
];
const FIND_ONE_RESULT = {
  createdAt: new Date(),
  description: "exampleDescription",
  id: "exampleId",
  maxInvitations: 42,
  name: "exampleName",
  requiresApproval: "true",
  validFrom: new Date(),
  validUntil: new Date(),
};

const service = {
  createInvitationConfig() {
    return CREATE_RESULT;
  },
  invitationConfigs: () => FIND_MANY_RESULT,
  invitationConfig: ({ where }: { where: { id: string } }) => {
    switch (where.id) {
      case existingId:
        return FIND_ONE_RESULT;
      case nonExistingId:
        return null;
    }
  },
};

const basicAuthGuard = {
  canActivate: (context: ExecutionContext) => {
    const argumentHost = context.switchToHttp();
    const request = argumentHost.getRequest();
    request.user = {
      roles: ["user"],
    };
    return true;
  },
};

const acGuard = {
  canActivate: () => {
    return true;
  },
};

const aclFilterResponseInterceptor = {
  intercept: (context: ExecutionContext, next: CallHandler) => {
    return next.handle().pipe(
      map((data) => {
        return data;
      })
    );
  },
};
const aclValidateRequestInterceptor = {
  intercept: (context: ExecutionContext, next: CallHandler) => {
    return next.handle();
  },
};

describe("InvitationConfig", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: InvitationConfigService,
          useValue: service,
        },
      ],
      controllers: [InvitationConfigController],
      imports: [ACLModule],
    })
      .overrideGuard(DefaultAuthGuard)
      .useValue(basicAuthGuard)
      .overrideGuard(ACGuard)
      .useValue(acGuard)
      .overrideInterceptor(AclFilterResponseInterceptor)
      .useValue(aclFilterResponseInterceptor)
      .overrideInterceptor(AclValidateRequestInterceptor)
      .useValue(aclValidateRequestInterceptor)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  test("POST /invitationConfigs", async () => {
    await request(app.getHttpServer())
      .post("/invitationConfigs")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        validFrom: CREATE_RESULT.validFrom.toISOString(),
        validUntil: CREATE_RESULT.validUntil.toISOString(),
      });
  });

  test("GET /invitationConfigs", async () => {
    await request(app.getHttpServer())
      .get("/invitationConfigs")
      .expect(HttpStatus.OK)
      .expect([
        {
          ...FIND_MANY_RESULT[0],
          createdAt: FIND_MANY_RESULT[0].createdAt.toISOString(),
          validFrom: FIND_MANY_RESULT[0].validFrom.toISOString(),
          validUntil: FIND_MANY_RESULT[0].validUntil.toISOString(),
        },
      ]);
  });

  test("GET /invitationConfigs/:id non existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/invitationConfigs"}/${nonExistingId}`)
      .expect(HttpStatus.NOT_FOUND)
      .expect({
        statusCode: HttpStatus.NOT_FOUND,
        message: `No resource was found for {"${"id"}":"${nonExistingId}"}`,
        error: "Not Found",
      });
  });

  test("GET /invitationConfigs/:id existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/invitationConfigs"}/${existingId}`)
      .expect(HttpStatus.OK)
      .expect({
        ...FIND_ONE_RESULT,
        createdAt: FIND_ONE_RESULT.createdAt.toISOString(),
        validFrom: FIND_ONE_RESULT.validFrom.toISOString(),
        validUntil: FIND_ONE_RESULT.validUntil.toISOString(),
      });
  });

  test("POST /invitationConfigs existing resource", async () => {
    const agent = request(app.getHttpServer());
    await agent
      .post("/invitationConfigs")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        validFrom: CREATE_RESULT.validFrom.toISOString(),
        validUntil: CREATE_RESULT.validUntil.toISOString(),
      })
      .then(function () {
        agent
          .post("/invitationConfigs")
          .send(CREATE_INPUT)
          .expect(HttpStatus.CONFLICT)
          .expect({
            statusCode: HttpStatus.CONFLICT,
          });
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
