// package com.example.scheduler.controller;

// import org.junit.jupiter.api.BeforeEach;
// import org.junit.jupiter.api.Test;
// import org.mockito.Mockito;
// import org.mockito.MockitoAnnotations;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
// import org.springframework.boot.test.mock.mockito.MockBean;
// import org.springframework.http.MediaType;
// import org.springframework.test.web.servlet.MockMvc;
// import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
// import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

// import com.example.scheduler.model.MessageRequest;
// import com.example.scheduler.service.MessageService;

// @WebMvcTest(controllers = MessageController.class)
// public class MessageControllerTest {

//     @Autowired
//     private MockMvc mockMvc;

//     @MockBean
//     private MessageService messageService;

//     @BeforeEach
//     public void setUp() {
//         MockitoAnnotations.openMocks(this);
//     }

//     @Test
//     public void testSendMessageEndpoint() throws Exception {
//         Mockito.doNothing().when(messageService).sendMessage(Mockito.any(MessageRequest.class));

//         mockMvc.perform(MockMvcRequestBuilders.post("/api/messages/send")
//                 .contentType(MediaType.APPLICATION_JSON)
//                 .content("{\"text\":\"Test message\"}"))
//                 .andExpect(MockMvcResultMatchers.status().isOk());
//     }
// }