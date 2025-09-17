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
import { RrppRewardController } from "../rrppReward.controller";
import { RrppRewardService } from "../rrppReward.service";

const nonExistingId = "nonExistingId";
const existingId = "existingId";
const CREATE_INPUT = {
  createdAt: new Date(),
  earnedAt: new Date(),
  id: "exampleId",
  quantity: 42,
  redeemedQuantity: 42,
  validatedAt: new Date(),
};
const CREATE_RESULT = {
  createdAt: new Date(),
  earnedAt: new Date(),
  id: "exampleId",
  quantity: 42,
  redeemedQuantity: 42,
  validatedAt: new Date(),
};
const FIND_MANY_RESULT = [
  {
    createdAt: new Date(),
    earnedAt: new Date(),
    id: "exampleId",
    quantity: 42,
    redeemedQuantity: 42,
    validatedAt: new Date(),
  },
];
const FIND_ONE_RESULT = {
  createdAt: new Date(),
  earnedAt: new Date(),
  id: "exampleId",
  quantity: 42,
  redeemedQuantity: 42,
  validatedAt: new Date(),
};

const service = {
  createRrppReward() {
    return CREATE_RESULT;
  },
  rrppRewards: () => FIND_MANY_RESULT,
  rrppReward: ({ where }: { where: { id: string } }) => {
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

describe("RrppReward", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: RrppRewardService,
          useValue: service,
        },
      ],
      controllers: [RrppRewardController],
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

  test("POST /rrppRewards", async () => {
    await request(app.getHttpServer())
      .post("/rrppRewards")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        earnedAt: CREATE_RESULT.earnedAt.toISOString(),
        validatedAt: CREATE_RESULT.validatedAt.toISOString(),
      });
  });

  test("GET /rrppRewards", async () => {
    await request(app.getHttpServer())
      .get("/rrppRewards")
      .expect(HttpStatus.OK)
      .expect([
        {
          ...FIND_MANY_RESULT[0],
          createdAt: FIND_MANY_RESULT[0].createdAt.toISOString(),
          earnedAt: FIND_MANY_RESULT[0].earnedAt.toISOString(),
          validatedAt: FIND_MANY_RESULT[0].validatedAt.toISOString(),
        },
      ]);
  });

  test("GET /rrppRewards/:id non existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/rrppRewards"}/${nonExistingId}`)
      .expect(HttpStatus.NOT_FOUND)
      .expect({
        statusCode: HttpStatus.NOT_FOUND,
        message: `No resource was found for {"${"id"}":"${nonExistingId}"}`,
        error: "Not Found",
      });
  });

  test("GET /rrppRewards/:id existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/rrppRewards"}/${existingId}`)
      .expect(HttpStatus.OK)
      .expect({
        ...FIND_ONE_RESULT,
        createdAt: FIND_ONE_RESULT.createdAt.toISOString(),
        earnedAt: FIND_ONE_RESULT.earnedAt.toISOString(),
        validatedAt: FIND_ONE_RESULT.validatedAt.toISOString(),
      });
  });

  test("POST /rrppRewards existing resource", async () => {
    const agent = request(app.getHttpServer());
    await agent
      .post("/rrppRewards")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        earnedAt: CREATE_RESULT.earnedAt.toISOString(),
        validatedAt: CREATE_RESULT.validatedAt.toISOString(),
      })
      .then(function () {
        agent
          .post("/rrppRewards")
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
