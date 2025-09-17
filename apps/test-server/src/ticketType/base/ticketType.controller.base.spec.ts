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
import { TicketTypeController } from "../ticketType.controller";
import { TicketTypeService } from "../ticketType.service";

const nonExistingId = "nonExistingId";
const existingId = "existingId";
const CREATE_INPUT = {
  basePrice: 42.424242424,
  createdAt: new Date(),
  description: "exampleDescription",
  id: "exampleId",
  isNominative: "true",
  maxPurchaseDate: new Date(),
  name: "exampleName",
  updatedAt: new Date(),
};
const CREATE_RESULT = {
  basePrice: 42.424242424,
  createdAt: new Date(),
  description: "exampleDescription",
  id: "exampleId",
  isNominative: "true",
  maxPurchaseDate: new Date(),
  name: "exampleName",
  updatedAt: new Date(),
};
const FIND_MANY_RESULT = [
  {
    basePrice: 42.424242424,
    createdAt: new Date(),
    description: "exampleDescription",
    id: "exampleId",
    isNominative: "true",
    maxPurchaseDate: new Date(),
    name: "exampleName",
    updatedAt: new Date(),
  },
];
const FIND_ONE_RESULT = {
  basePrice: 42.424242424,
  createdAt: new Date(),
  description: "exampleDescription",
  id: "exampleId",
  isNominative: "true",
  maxPurchaseDate: new Date(),
  name: "exampleName",
  updatedAt: new Date(),
};

const service = {
  createTicketType() {
    return CREATE_RESULT;
  },
  ticketTypes: () => FIND_MANY_RESULT,
  ticketType: ({ where }: { where: { id: string } }) => {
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

describe("TicketType", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: TicketTypeService,
          useValue: service,
        },
      ],
      controllers: [TicketTypeController],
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

  test("POST /ticketTypes", async () => {
    await request(app.getHttpServer())
      .post("/ticketTypes")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        maxPurchaseDate: CREATE_RESULT.maxPurchaseDate.toISOString(),
        updatedAt: CREATE_RESULT.updatedAt.toISOString(),
      });
  });

  test("GET /ticketTypes", async () => {
    await request(app.getHttpServer())
      .get("/ticketTypes")
      .expect(HttpStatus.OK)
      .expect([
        {
          ...FIND_MANY_RESULT[0],
          createdAt: FIND_MANY_RESULT[0].createdAt.toISOString(),
          maxPurchaseDate: FIND_MANY_RESULT[0].maxPurchaseDate.toISOString(),
          updatedAt: FIND_MANY_RESULT[0].updatedAt.toISOString(),
        },
      ]);
  });

  test("GET /ticketTypes/:id non existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/ticketTypes"}/${nonExistingId}`)
      .expect(HttpStatus.NOT_FOUND)
      .expect({
        statusCode: HttpStatus.NOT_FOUND,
        message: `No resource was found for {"${"id"}":"${nonExistingId}"}`,
        error: "Not Found",
      });
  });

  test("GET /ticketTypes/:id existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/ticketTypes"}/${existingId}`)
      .expect(HttpStatus.OK)
      .expect({
        ...FIND_ONE_RESULT,
        createdAt: FIND_ONE_RESULT.createdAt.toISOString(),
        maxPurchaseDate: FIND_ONE_RESULT.maxPurchaseDate.toISOString(),
        updatedAt: FIND_ONE_RESULT.updatedAt.toISOString(),
      });
  });

  test("POST /ticketTypes existing resource", async () => {
    const agent = request(app.getHttpServer());
    await agent
      .post("/ticketTypes")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        maxPurchaseDate: CREATE_RESULT.maxPurchaseDate.toISOString(),
        updatedAt: CREATE_RESULT.updatedAt.toISOString(),
      })
      .then(function () {
        agent
          .post("/ticketTypes")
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
