import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { CharacteristicGroupComponent } from '../../lib/organisms/characteristic-group.component/characteristic-group.component';

const meta: Meta<CharacteristicGroupComponent> = {
  title: 'Organisms/Characteristic Group',
  component: CharacteristicGroupComponent,
  decorators: [
    moduleMetadata({
      imports: [CharacteristicGroupComponent],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Complete characteristic group organism.

### Includes
- Expansion panel
- Group header
- Characteristics table
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<CharacteristicGroupComponent>;

const mockGroup = {
  id: 1,
  code: 'QN',
  level: 'MG/VG',
  title: 'Tree: vigor',
  rows: [
    { value: 'very weak', varieties: 'Grenadier', notes: 1 },
    { value: 'weak', varieties: 'Alkmene', notes: 3 },
    { value: 'medium', varieties: 'Gala', notes: 5 },
    { value: 'strong', varieties: 'Elstar', notes: 7 },
  ],
};

export const Default: Story = {
  args: {
    group: mockGroup,
  },
};

export const WithFewRows: Story = {
  args: {
    group: {
      ...mockGroup,
      rows: mockGroup.rows.slice(0, 2),
    },
  },
};

export const ManyRows: Story = {
  args: {
    group: {
      ...mockGroup,
      rows: [
        ...mockGroup.rows,
        { value: 'very strong', varieties: 'Gloster', notes: 9 },
      ],
    },
  },
};

export const InContext: Story = {
  render: () => ({
    template: `
      <div style="padding: 16px; background: #fafafa;">
        <app-characteristic-group [group]="group"></app-characteristic-group>
      </div>
    `,
    props: {
      group: mockGroup,
    },
  }),
};
