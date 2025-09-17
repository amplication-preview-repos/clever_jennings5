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
import { RrppSupervisorLiquidationController } from "../rrppSupervisorLiquidation.controller";
import { RrppSupervisorLiquidationService } from "../rrppSupervisorLiquidation.service";

const nonExistingId = "nonExistingId";
const existingId = "existingId";
const CREATE_INPUT = {
  createdAt: new Date(),
  id: "exampleId",
  netAmountToPay: 42.424242424,
  periodEnd: new Date(),
  periodStart: new Date(),
  processedAt: new Date(),
  reference: "exampleReference",
  totalSubordinateSales: 42.424242424,
  totalSupervisorCommission: 42.424242424,
};
const CREATE_RESULT = {
  createdAt: new Date(),
  id: "exampleId",
  netAmountToPay: 42.424242424,
  periodEnd: new Date(),
  periodStart: new Date(),
  processedAt: new Date(),
  reference: "exampleReference",
  totalSubordinateSales: 42.424242424,
  totalSupervisorCommission: 42.424242424,
};
const FIND_MANY_RESULT = [
  {
    createdAt: new Date(),
    id: "exampleId",
    netAmountToPay: 42.424242424,
    periodEnd: new Date(),
    periodStart: new Date(),
    processedAt: new Date(),
    reference: "exampleReference",
    totalSubordinateSales: 42.424242424,
    totalSupervisorCommission: 42.424242424,
  },
];
const FIND_ONE_RESULT = {
  createdAt: new Date(),
  id: "exampleId",
  netAmountToPay: 42.424242424,
  periodEnd: new Date(),
  periodStart: new Date(),
  processedAt: new Date(),
  reference: "exampleReference",
  totalSubordinateSales: 42.424242424,
  totalSupervisorCommission: 42.424242424,
};

const service = {
  createRrppSupervisorLiquidation() {
    return CREATE_RESULT;
  },
  rrppSupervisorLiquidations: () => FIND_MANY_RESULT,
  rrppSupervisorLiquidation: ({ where }: { where: { id: string } }) => {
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

describe("RrppSupervisorLiquidation", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: RrppSupervisorLiquidationService,
          useValue: service,
        },
      ],
      controllers: [RrppSupervisorLiquidationController],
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

  test("POST /rrppSupervisorLiquidations", async () => {
    await request(app.getHttpServer())
      .post("/rrppSupervisorLiquidations")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        periodEnd: CREATE_RESULT.periodEnd.toISOString(),
        periodStart: CREATE_RESULT.periodStart.toISOString(),
        processedAt: CREATE_RESULT.processedAt.toISOString(),
      });
  });

  test("GET /rrppSupervisorLiquidations", async () => {
    await request(app.getHttpServer())
      .get("/rrppSupervisorLiquidations")
      .expect(HttpStatus.OK)
      .expect([
        {
          ...FIND_MANY_RESULT[0],
          createdAt: FIND_MANY_RESULT[0].createdAt.toISOString(),
          periodEnd: FIND_MANY_RESULT[0].periodEnd.toISOString(),
          periodStart: FIND_MANY_RESULT[0].periodStart.toISOString(),
          processedAt: FIND_MANY_RESULT[0].processedAt.toISOString(),
        },
      ]);
  });

  test("GET /rrppSupervisorLiquidations/:id non existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/rrppSupervisorLiquidations"}/${nonExistingId}`)
      .expect(HttpStatus.NOT_FOUND)
      .expect({
        statusCode: HttpStatus.NOT_FOUND,
        message: `No resource was found for {"${"id"}":"${nonExistingId}"}`,
        error: "Not Found",
      });
  });

  test("GET /rrppSupervisorLiquidations/:id existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/rrppSupervisorLiquidations"}/${existingId}`)
      .expect(HttpStatus.OK)
      .expect({
        ...FIND_ONE_RESULT,
        createdAt: FIND_ONE_RESULT.createdAt.toISOString(),
        periodEnd: FIND_ONE_RESULT.periodEnd.toISOString(),
        periodStart: FIND_ONE_RESULT.periodStart.toISOString(),
        processedAt: FIND_ONE_RESULT.processedAt.toISOString(),
      });
  });

  test("POST /rrppSupervisorLiquidations existing resource", async () => {
    const agent = request(app.getHttpServer());
    await agent
      .post("/rrppSupervisorLiquidations")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        periodEnd: CREATE_RESULT.periodEnd.toISOString(),
        periodStart: CREATE_RESULT.periodStart.toISOString(),
        processedAt: CREATE_RESULT.processedAt.toISOString(),
      })
      .then(function () {
        agent
          .post("/rrppSupervisorLiquidations")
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
