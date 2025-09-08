# 4. PyTorch

PyTorch is an open-source machine learning library based on the Torch library, used for applications such as computer vision and natural language processing. It was developed by Facebook's AI Research lab (FAIR). PyTorch is known for its flexibility and imperative programming style, which makes it popular among researchers.

## Getting Started

You can install PyTorch by following the instructions on the official website, as the command can vary depending on your system and CUDA version.

-   [pytorch.org](https://pytorch.org/get-started/locally/)

## Building a Simple Neural Network with PyTorch

Let's build the same MNIST digit classification model using PyTorch.

```python
import torch
import torch.nn as nn
import torch.optim as optim
import torchvision
import torchvision.transforms as transforms

# 1. Load and preprocess the data
transform = transforms.Compose(
    [transforms.ToTensor(),
     transforms.Normalize((0.5,), (0.5,))])

trainset = torchvision.datasets.MNIST(root='./data', train=True,
                                        download=True, transform=transform)
trainloader = torch.utils.data.DataLoader(trainset, batch_size=64,
                                          shuffle=True)

testset = torchvision.datasets.MNIST(root='./data', train=False,
                                       download=True, transform=transform)
testloader = torch.utils.data.DataLoader(testset, batch_size=64,
                                         shuffle=False)

# 2. Define the neural network
class Net(nn.Module):
    def __init__(self):
        super(Net, self).__init__()
        self.flatten = nn.Flatten()
        self.fc1 = nn.Linear(28 * 28, 128)
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(128, 10)

    def forward(self, x):
        x = self.flatten(x)
        x = self.fc1(x)
        x = self.relu(x)
        x = self.fc2(x)
        return x

model = Net()

# 3. Define a loss function and optimizer
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)

# 4. Train the network
for epoch in range(5):  # loop over the dataset multiple times
    running_loss = 0.0
    for i, data in enumerate(trainloader, 0):
        inputs, labels = data

        optimizer.zero_grad()

        outputs = model(inputs)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()

        running_loss += loss.item()
    print(f'Epoch {epoch + 1}, Loss: {running_loss / len(trainloader)}')

print('Finished Training')

# 5. Evaluate the model
correct = 0
total = 0
with torch.no_grad():
    for data in testloader:
        images, labels = data
        outputs = model(images)
        _, predicted = torch.max(outputs.data, 1)
        total += labels.size(0)
        correct += (predicted == labels).sum().item()

print(f'Accuracy of the network on the 10000 test images: {100 * correct / total}%')
```

## TensorFlow vs. PyTorch

| Feature           | TensorFlow                                 | PyTorch                                    |
| :---------------- | :----------------------------------------- | :----------------------------------------- |
| **API Level**     | Keras provides a high-level API            | More Pythonic and imperative               |
| **Graphs**        | Primarily uses static computation graphs   | Uses dynamic computation graphs            |
| **Debugging**     | Can be more difficult to debug             | Easier to debug with standard Python tools |
| **Community**     | Larger community, widely used in production| Very popular in the research community     |

Both TensorFlow and PyTorch are excellent frameworks for deep learning. The choice between them often comes down to personal preference and the specific needs of your project.

This concludes the "From Zero to Hero" Python curriculum. You have journeyed from the very basics of Python to the cutting edge of artificial intelligence. The next step is to apply what you've learned by building your own projects. Congratulations and happy coding!
