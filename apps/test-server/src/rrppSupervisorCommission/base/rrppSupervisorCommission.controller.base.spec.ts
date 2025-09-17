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
import { RrppSupervisorCommissionController } from "../rrppSupervisorCommission.controller";
import { RrppSupervisorCommissionService } from "../rrppSupervisorCommission.service";

const nonExistingId = "nonExistingId";
const existingId = "existingId";
const CREATE_INPUT = {
  commissionValue: 42.424242424,
  createdAt: new Date(),
  id: "exampleId",
  isActive: "true",
};
const CREATE_RESULT = {
  commissionValue: 42.424242424,
  createdAt: new Date(),
  id: "exampleId",
  isActive: "true",
};
const FIND_MANY_RESULT = [
  {
    commissionValue: 42.424242424,
    createdAt: new Date(),
    id: "exampleId",
    isActive: "true",
  },
];
const FIND_ONE_RESULT = {
  commissionValue: 42.424242424,
  createdAt: new Date(),
  id: "exampleId",
  isActive: "true",
};

const service = {
  createRrppSupervisorCommission() {
    return CREATE_RESULT;
  },
  rrppSupervisorCommissions: () => FIND_MANY_RESULT,
  rrppSupervisorCommission: ({ where }: { where: { id: string } }) => {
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

describe("RrppSupervisorCommission", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: RrppSupervisorCommissionService,
          useValue: service,
        },
      ],
      controllers: [RrppSupervisorCommissionController],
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

  test("POST /rrppSupervisorCommissions", async () => {
    await request(app.getHttpServer())
      .post("/rrppSupervisorCommissions")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
      });
  });

  test("GET /rrppSupervisorCommissions", async () => {
    await request(app.getHttpServer())
      .get("/rrppSupervisorCommissions")
      .expect(HttpStatus.OK)
      .expect([
        {
          ...FIND_MANY_RESULT[0],
          createdAt: FIND_MANY_RESULT[0].createdAt.toISOString(),
        },
      ]);
  });

  test("GET /rrppSupervisorCommissions/:id non existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/rrppSupervisorCommissions"}/${nonExistingId}`)
      .expect(HttpStatus.NOT_FOUND)
      .expect({
        statusCode: HttpStatus.NOT_FOUND,
        message: `No resource was found for {"${"id"}":"${nonExistingId}"}`,
        error: "Not Found",
      });
  });

  test("GET /rrppSupervisorCommissions/:id existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/rrppSupervisorCommissions"}/${existingId}`)
      .expect(HttpStatus.OK)
      .expect({
        ...FIND_ONE_RESULT,
        createdAt: FIND_ONE_RESULT.createdAt.toISOString(),
      });
  });

  test("POST /rrppSupervisorCommissions existing resource", async () => {
    const agent = request(app.getHttpServer());
    await agent
      .post("/rrppSupervisorCommissions")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
      })
      .then(function () {
        agent
          .post("/rrppSupervisorCommissions")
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
